# USC-UDT: United States Code in ISA-95/88 UDT Format

## The Challenge
- Raw USC: ~60 million words, ~80 million tokens
- Goal: Compress to <5 million tokens while preserving legal precision

## Compression Approach

### ISA-95 Hierarchy (Enterprise Level)
```
USC Master Provider
├── Title Providers (54 titles)
│   ├── Chapter UDTs
│   │   └── Section UDTs
```

### ISA-88 Templates (Batch Control)
Legal sections follow repeating patterns. We encode these as templates:

| Code | Pattern | Example |
|------|---------|---------|
| `DEF` | Definition | "The term 'X' means Y" |
| `PROHIBITION` | Unlawful act | "It shall be unlawful to..." |
| `REQUIREMENT` | Mandate | "The Secretary shall..." |
| `PENALTY_BOTH` | Criminal penalty | "fined or imprisoned, or both" |
| `AUTHORIZATION` | Appropriation | "authorized to be appropriated..." |

### Phrase Tokens
Common phrases compressed to tokens:
- `$P.USC` → "United States Code"
- `$P.CONG` → "Congress of the United States"
- `$P.NOTWITH` → "Notwithstanding any other provision of law"

### Definition References
Define once, reference everywhere:
- `$D.PERSON` → full legal definition of "person"
- `$D.STATE` → includes territories, DC, etc.
- `$D.WILLFULLY` → mens rea standard

## Compression Results

| Title | Raw Tokens | Compressed | Ratio |
|-------|------------|------------|-------|
| Title 1 | ~2,500 | ~450 | 5.5:1 |
| Title 18 (est) | ~800,000 | ~100,000 | 8:1 |

### Estimated Total
- With templates: **5-8 million tokens**
- Skeleton + key provisions: **1-2 million tokens**

## File Structure
```
usc/
├── tags/
│   └── provider.json      # Master title index
└── udt/
    ├── templates.json     # Section pattern templates
    ├── phrases.json       # Common phrase tokens
    ├── definitions.json   # Cross-title definitions
    └── title-XX.json      # Individual title UDTs
```

## Usage
```javascript
// Expand a compressed section
function expandSection(section) {
  let text = section.content;
  // Replace phrase tokens
  text = text.replace(/\$P\.(\w+)/g, (_, key) => phrases.P[key]);
  // Replace definition tokens
  text = text.replace(/\$D\.(\w+)/g, (_, key) => definitions.D[key].text);
  // Apply template if applicable
  if (templates.T[section.type]) {
    text = applyTemplate(templates.T[section.type], section);
  }
  return text;
}
```

## Legal Note
This is an educational compression experiment. For authoritative text, consult:
- [uscode.house.gov](https://uscode.house.gov)
- [law.cornell.edu/uscode](https://www.law.cornell.edu/uscode)
