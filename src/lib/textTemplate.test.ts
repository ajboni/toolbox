import { describe, expect, it } from 'vitest';
import {
  TEMPLATE_PRESETS,
  describeTemplate,
  detectDelimiter,
  findPreset,
  renderTemplate,
} from './textTemplate';

describe('detectDelimiter', () => {
  it('detects commas, semicolons and pipes', () => {
    expect(detectDelimiter(['a,b,c', '1,2,3'])).toBe('comma');
    expect(detectDelimiter(['a;b;c', '1;2;3'])).toBe('semicolon');
    expect(detectDelimiter(['a|b|c', '1|2|3'])).toBe('pipe');
  });

  it('prefers tabs over commas inside quoted text', () => {
    expect(detectDelimiter(['"Smith, John"\t42', '"Ada, Lovelace"\t36'])).toBe('tab');
  });

  it('detects a comma after a quote that is not at the start of a cell', () => {
    expect(detectDelimiter(['5" screen,10', '7" screen,20'])).toBe('comma');
  });

  it('detects runs of spaces', () => {
    expect(detectDelimiter(['Ada  Lovelace', 'Grace  Hopper'])).toBe('spaces');
  });

  it('returns none for a single column', () => {
    expect(detectDelimiter(['one', 'two', 'three'])).toBe('none');
    expect(detectDelimiter([])).toBe('none');
  });

  it('ignores a delimiter that only appears in one of several lines', () => {
    expect(detectDelimiter(['a,b,c', 'one column', 'two columns'])).toBe('none');
  });
});

describe('renderTemplate rows and tokens', () => {
  it('renders one line per row with column tokens', () => {
    const result = renderTemplate('Ada,ada@example.com\nGrace,grace@example.com', "'$1' <$2>");
    expect(result.output).toBe("'Ada' <ada@example.com>\n'Grace' <grace@example.com>");
    expect(result.columns).toBe(2);
    expect(result.parsedRows).toBe(2);
    expect(result.emittedRows).toBe(2);
  });

  it('supports $0, $NF, $NR, multi-digit columns and $$', () => {
    const result = renderTemplate('1,2,3,4,5,6,7,8,9,10,11,12', '$0|$NF|$NR|$12|$$');
    expect(result.output).toBe('1,2,3,4,5,6,7,8,9,10,11,12|12|1|12|$');
  });

  it('renders missing columns as empty and keeps the row', () => {
    const result = renderTemplate('a,b\n1', '$1-$2-$3');
    expect(result.output).toBe('a-b-\n1--');
  });

  it('splits quoted cells and keeps commas inside them', () => {
    expect(renderTemplate('"Smith, John",42', '$2:$1').output).toBe('42:Smith, John');
  });

  it('unescapes doubled quotes', () => {
    expect(renderTemplate('"He said ""hi""",1', '$1').output).toBe('He said "hi"');
  });

  it('keeps an unterminated quote literal', () => {
    expect(renderTemplate('"abc,1', '$1').output).toBe('"abc,1');
  });

  it('normalises CRLF and trailing newlines', () => {
    const result = renderTemplate('a\r\nb\r\n', '$1');
    expect(result.output).toBe('a\nb');
    expect(result.parsedRows).toBe(2);
  });

  it('skips blank lines by default but keeps the source line number', () => {
    const result = renderTemplate('a\n\nb', '$1:$NR');
    expect(result.output).toBe('a:1\nb:3');
  });

  it('keeps blank lines when asked', () => {
    const result = renderTemplate('a\n\nb', '$NR', { skipBlank: false });
    expect(result.output).toBe('1\n2\n3');
  });

  it('trims cells unless trimming is off', () => {
    expect(renderTemplate(' a , b ', '$1|$2').output).toBe('a|b');
    expect(renderTemplate(' a , b ', '$1|$2', { trim: false }).output).toBe(' a | b ');
  });

  it('reads the whole line with no detected delimiter', () => {
    const result = renderTemplate('one\n two', '[$1]');
    expect(result.output).toBe('[one]\n[two]');
    expect(renderTemplate('one\n two', '[$0]', { trim: false }).output).toBe('[one]\n[ two]');
  });

  it('keeps a line whole when the separator is set to none', () => {
    expect(renderTemplate('a,b', '$1', { delimiter: 'none' }).output).toBe('a,b');
  });

  it('splits custom separators by regex', () => {
    const result = renderTemplate('a | b | c', '$1,$2,$3', {
      delimiter: 'custom',
      customDelimiter: String.raw`\s*\|\s*`,
    });
    expect(result.output).toBe('a,b,c');
    expect(result.delimiter).toBe('custom');
  });

  it('falls back to auto detection when the custom separator is invalid', () => {
    const result = renderTemplate('a,b', '$1-$2', {
      delimiter: 'custom',
      customDelimiter: '(',
    });
    expect(result.output).toBe('a-b');
    expect(result.issues[0]?.message).toContain('Invalid custom separator');
  });

  it('falls back to auto detection when the custom separator matches nothing', () => {
    const result = renderTemplate('a,b', '$1-$2', {
      delimiter: 'custom',
      customDelimiter: '',
    });
    expect(result.output).toBe('a-b');
    expect(result.issues[0]?.message).toContain('Custom separator is empty');
  });
});

describe('renderTemplate headers', () => {
  const input = `name,email\nAda,ada@example.com\nGrace,grace@example.com`;

  it('uses header names and drops the header row', () => {
    const result = renderTemplate(input, '{Name} <{email}>', { header: true });
    expect(result.output).toBe('Ada <ada@example.com>\nGrace <grace@example.com>');
    expect(result.header).toEqual(['name', 'email']);
    expect(result.parsedRows).toBe(2);
  });

  it('leaves unknown header names literal', () => {
    expect(renderTemplate(input, '{"user": "{email}", "x": "{missing}"}', { header: true }).output).toBe(
      '{"user": "ada@example.com", "x": "{missing}"}\n{"user": "grace@example.com", "x": "{missing}"}',
    );
  });

  it('leaves braces alone when headers are disabled', () => {
    expect(renderTemplate(input, '{"name": "$1"}').output.split('\n')[0]).toBe(
      '{"name": "name"}',
    );
  });

  it('renders short rows with empty cells', () => {
    const result = renderTemplate('a,b,c\n1,2', '$1-$2-$3', { header: false });
    expect(result.output).toBe('a-b-c\n1-2-');
  });
});

describe('renderTemplate transforms', () => {
  it('applies simple transforms', () => {
    expect(renderTemplate('ada lovelace', 'upper($1)').output).toBe('ADA LOVELACE');
    expect(renderTemplate('ADA', 'lower($1)').output).toBe('ada');
    expect(renderTemplate('  ada  ', 'trim($1)').output).toBe('ada');
    expect(renderTemplate('ada LOVELACE', 'title($1)').output).toBe('Ada Lovelace');
  });

  it('pads, slices and replaces', () => {
    expect(renderTemplate('ab', 'pad($1, 5, "-")').output).toBe('ab---');
    expect(renderTemplate('abcdef', 'substr($1, 2, 3)').output).toBe('bcd');
    expect(renderTemplate('abcdef', 'substr($1, 2)').output).toBe('bcdef');
    expect(renderTemplate('a-b-c', 'replace($1, "-", " ")').output).toBe('a b c');
  });

  it('nests calls and accepts quoted commas', () => {
    expect(renderTemplate('  ada  ', 'upper(trim($1))').output).toBe('ADA');
    expect(renderTemplate('"a,b",1', 'replace($1, ",", ";")').output).toBe('a;b');
  });

  it('leaves unknown functions as text', () => {
    expect(renderTemplate('a', 'shout($1)').output).toBe('shout(a)');
  });

  it('reports an unclosed call and keeps the row', () => {
    const result = renderTemplate('a', 'upper($1');
    expect(result.output).toBe('upper($1');
    expect(result.issues[0]?.message).toContain('Unclosed upper() call');
    expect(result.issues[0]?.line).toBe(1);
  });

  it('escapes a literal dollar', () => {
    expect(renderTemplate('a', '$$$1').output).toBe('$a');
  });
});

describe('renderTemplate row options', () => {
  it('filters with contains, ignoring case', () => {
    const result = renderTemplate('Ada,1\nGrace,2', '$1', { filterMode: 'contains', filter: 'ada' });
    expect(result.output).toBe('Ada');
  });

  it('filters with a regex', () => {
    const result = renderTemplate('Ada\nGrace\nAlan', '$1', { filterMode: 'regex', filter: '^A' });
    expect(result.output).toBe('Ada\nAlan');
  });

  it('reports an invalid filter and keeps every row', () => {
    const result = renderTemplate('Ada\nGrace', '$1', { filterMode: 'regex', filter: '[' });
    expect(result.output).toBe('Ada\nGrace');
    expect(result.issues[0]?.message).toContain('Invalid filter pattern');
  });

  it('deduplicates by cells', () => {
    const result = renderTemplate('a,b\na,b\na,c', '$1-$2', { dedupe: true });
    expect(result.output).toBe('a-b\na-c');
  });

  it('sorts rows and keeps the source line in $NR', () => {
    const result = renderTemplate('3\n1\n2', '$1:$NR', { sort: 'asc' });
    expect(result.output).toBe('1:2\n2:3\n3:1');
  });

  it('sorts descending and compares numbers numerically', () => {
    expect(renderTemplate('item2\nitem10', '$1', { sort: 'desc' }).output).toBe('item10\nitem2');
  });

  it('limits the number of emitted rows', () => {
    const result = renderTemplate('a\nb\nc', '$1', { limit: 2 });
    expect(result.output).toBe('a\nb');
    expect(result.parsedRows).toBe(3);
    expect(result.emittedRows).toBe(2);
  });

  it('appends a suffix to every row', () => {
    expect(renderTemplate('a\nb', '$1', { suffix: ';' }).output).toBe('a;\nb;');
  });

  it('handles empty input and an empty pattern', () => {
    const empty = renderTemplate('', '$1');
    expect(empty.output).toBe('');
    expect(empty.parsedRows).toBe(0);
    expect(empty.columns).toBe(0);

    const noPattern = renderTemplate('a\nb', '');
    expect(noPattern.output).toBe('');
    expect(noPattern.emittedRows).toBe(2);
  });
});

describe('presets', () => {
  it('renders every preset sample without issues', () => {
    for (const preset of TEMPLATE_PRESETS) {
      const result = renderTemplate(preset.sample, preset.pattern, preset.options);
      expect(result.issues, preset.id).toEqual([]);
      expect(result.emittedRows, preset.id).toBeGreaterThan(0);
      expect(result.output, preset.id).not.toBe('');
    }
  });

  it('renders the SQL preset one statement per row', () => {
    const preset = findPreset('sql-insert');
    const result = renderTemplate(preset.sample, preset.pattern, preset.options);
    expect(result.output.split('\n')[0]).toBe(
      "INSERT INTO users (name, email) VALUES ('Ada Lovelace', 'ada@example.com');",
    );
    expect(result.emittedRows).toBe(3);
  });

  it('extracts a column by header name', () => {
    const preset = findPreset('header-column');
    const result = renderTemplate(preset.sample, preset.pattern, preset.options);
    expect(result.output).toBe('ada@example.com\ngrace@example.com');
  });

  it('falls back to the first preset for an unknown id', () => {
    expect(findPreset('missing').id).toBe('sql-insert');
  });
});

describe('describeTemplate', () => {
  it('describes rows and columns', () => {
    expect(describeTemplate(renderTemplate('a,b\nc,d', '$1'))).toBe('2 rows · 2 columns');
    expect(describeTemplate(renderTemplate('a', '$1'))).toBe('1 row · 1 column');
  });

  it('describes a filtered result', () => {
    expect(describeTemplate(renderTemplate('a\nb', '$1', { limit: 1 }))).toBe(
      '1 of 2 rows · 1 column',
    );
  });

  it('handles empty input', () => {
    expect(describeTemplate(renderTemplate('', '$1'))).toContain('No rows');
  });
});
