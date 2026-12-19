import {createCodeLanguage} from '@astryxdesign/core/CodeBlock';

type Rule = [type: string, regex: RegExp];

/** Paints the first rule that matches at each position; text no rule matches keeps the default colour. */
function tokenizer(rules: Rule[]) {
  const sticky = rules.map(([type, regex]) => [type, new RegExp(regex.source, regex.flags.replace('y', '') + 'y')] as const);
  return (code: string) => {
    const tokens: {type: string; start: number; end: number}[] = [];
    let at = 0;
    while (at < code.length) {
      let matched = false;
      for (const [type, regex] of sticky) {
        regex.lastIndex = at;
        const match = regex.exec(code);
        if (match && match[0].length > 0) {
          tokens.push({type, start: at, end: at + match[0].length});
          at += match[0].length;
          matched = true;
          break;
        }
      }
      if (!matched) at += 1;
    }
    return tokens;
  };
}

const lineStart = (code: string, at: number) => at === 0 || code[at - 1] === '\n';

/** Rules that only apply at the start of a line. */
function atLineStart(rules: Rule[], inline: Rule[]) {
  const head = tokenizer(rules);
  const body = tokenizer(inline);
  return (code: string) => {
    const tokens: {type: string; start: number; end: number}[] = [];
    let offset = 0;
    for (const line of code.split('\n')) {
      const first = head(line)[0];
      let rest = 0;
      if (first && first.start === 0 && lineStart(line, 0)) {
        tokens.push({...first, start: offset, end: offset + first.end});
        rest = first.end;
      }
      for (const token of body(line.slice(rest))) {
        tokens.push({...token, start: offset + rest + token.start, end: offset + rest + token.end});
      }
      offset += line.length + 1;
    }
    return tokens;
  };
}

const asciidocInline: Rule[] = [
  ['function', /\b(?:include|image|xref|link)::?/],
  ['string', /[^\s[\]]+(?=\[)/],
  ['punctuation', /[[\]]/],
  ['constant', /\{[\w-]+\}/],
  ['keyword', /\*[^*\n]+\*/],
];

export const asciidocLanguage = createCodeLanguage({
  name: 'asciidoc',
  identifiers: ['asciidoc', 'adoc'],
  fileExtensions: ['adoc'],
  tokenize: atLineStart(
    [
      ['tag', /^=+ .*/],
      ['property', /^:[\w-]+:/],
      ['string', /^\.[^\s.].*/], // block title
      ['keyword', /^(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION):/],
      ['operator', /^(?:\.+ |\*+ |\+$)/],
    ],
    asciidocInline,
  ),
});

export const writersideLanguage = createCodeLanguage({
  name: 'markdown',
  identifiers: ['writerside'],
  tokenize: atLineStart(
    [
      ['tag', /^#{1,6} .*/],
      ['operator', /^(?:\s*\d+\. |\s*[-*+] |>)/],
      ['attribute', /^\{[^}\n]*\}$/],
    ],
    [
      ['keyword', /\*\*[^*\n]+\*\*/],
      ['punctuation', /!?\[/],
      ['string', /[^[\]\n]+(?=\]\()/],
      ['punctuation', /\]\(/],
      ['function', /[^)\s]+(?=\))/],
      ['punctuation', /\)/],
      ['constant', /%[\w.]+%/],
      ['operator', /^>/],
    ],
  ),
});
