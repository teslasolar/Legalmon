# USC-UDT Encoding Progress

> Compressing the entire United States Code into token-efficient ISA-95/88 UDT format

## 📊 Overall Stats

| Metric | Value |
|--------|-------|
| **Total Titles** | 54 |
| **Titles Encoded** | 2 |
| **Sections Encoded** | 208 |
| **Raw Tokens (est)** | 80,000,000 |
| **Compressed Tokens** | 7,500 |
| **Average Ratio** | 11:1 |
| **Target** | < 5,000,000 tokens |

## ✅ Completed Titles

### Title 1 - General Provisions
| Metric | Value |
|--------|-------|
| Chapters | 3 |
| Sections | 33 |
| Raw Tokens | ~2,500 |
| Compressed | ~450 |
| **Ratio** | **5.5:1** |

**Contents:**
- Ch 1: Rules of Construction (words, gender, definitions)
- Ch 2: Acts and Resolutions (enacting clause, formalities)
- Ch 3: Code of Laws (publication, positive law)

---

### Title 18 - Crimes and Criminal Procedure
| Metric | Value |
|--------|-------|
| Chapters | 15 (of 123) |
| Sections | 175 (of 2,725) |
| Raw Tokens | ~85,000 |
| Compressed | ~6,500 |
| **Ratio** | **13:1** |

**Chapters Encoded:**
| Ch | Name | Sections | Key Statutes |
|----|------|----------|--------------|
| 1 | General Provisions | 6 | §1-7 (definitions, principals) |
| 7 | Assault | 7 | §111-119 (federal officers, domestic) |
| 11 | Bribery | 14 | §201-227 (public corruption) |
| 13 | Civil Rights | 9 | §241-249 (hate crimes, §1983 criminal) |
| 25 | Counterfeiting | 20 | §470-514 (currency, securities) |
| 31 | Embezzlement | 19 | §641-670 (theft, public funds) |
| 41 | Extortion | 10 | §871-880 (threats, Hobbs Act) |
| 47 | Fraud | 25 | §1001-1040 (false statements, ID, cyber) |
| 51 | Homicide | 12 | §1111-1122 (murder, manslaughter) |
| 63 | Mail Fraud | 11 | §1341-1351 (wire, securities, SOX) |
| 73 | Obstruction | 21 | §1501-1521 (witness, evidence) |
| 77 | Trafficking | 17 | §1581-1597 (slavery, forced labor) |
| 95-96 | RICO | 18 | §1951-1968 (racketeering, money laundering) |
| 113B | Terrorism | 15 | §2331-2339D (material support, WMD) |
| 119 | Wiretap | 10 | §2510-2522 (interception) |

**Remaining Title 18 Chapters:** 108 chapters (~2,550 sections)

---

## 🔄 In Progress

*None currently*

---

## 📋 Pending Titles (Priority Order)

### High Priority (Core Law)
| Title | Name | Est. Sections | Notes |
|-------|------|---------------|-------|
| 26 | Internal Revenue Code | ~10,000 | MASSIVE - needs sub-templates |
| 28 | Judiciary | ~1,500 | Courts, procedure, FOIA |
| 11 | Bankruptcy | ~800 | Highly structured |
| 42 | Public Health | ~2,000 | Civil rights, Medicare/Medicaid |
| 52 | Voting/Elections | ~500 | Campaign finance, VRA |

### Medium Priority (Regulatory)
| Title | Name | Est. Sections | Notes |
|-------|------|---------------|-------|
| 5 | Government Organization | ~1,200 | APA, FOIA, privacy |
| 15 | Commerce and Trade | ~1,500 | Antitrust, FTC, securities |
| 17 | Copyrights | ~400 | IP law, DMCA |
| 21 | Food and Drugs | ~800 | FDA, controlled substances |
| 29 | Labor | ~600 | FLSA, OSHA, ERISA |
| 35 | Patents | ~400 | Patent law, USPTO |
| 47 | Telecommunications | ~500 | FCC, net neutrality |

### Lower Priority (Specialized)
| Title | Name | Est. Sections | Notes |
|-------|------|---------------|-------|
| 2 | The Congress | ~200 | Organization |
| 3 | The President | ~100 | Executive office |
| 4 | Flag, Seal, Emblems | ~50 | Symbolic |
| 10 | Armed Forces | ~3,000 | Military law - UCMJ |
| 8 | Immigration | ~800 | INA |
| 19 | Customs | ~600 | Trade law |

---

## 🛠️ Compression Techniques

### Templates Created
| File | Purpose | Patterns |
|------|---------|----------|
| `templates.json` | General legal | DEF, PROHIBITION, REQUIREMENT, PENALTY, EXCEPTION |
| `templates-criminal.json` | Title 18 specific | CRIME_BASIC, CRIME_WILLFUL, PENALTY_A-E |
| `phrases.json` | Common phrases | 30+ tokens ($P.USC, $P.CONG, etc.) |
| `definitions.json` | Cross-title defs | 18+ definitions ($D.PERSON, $D.STATE, etc.) |

### Templates Needed
- [ ] `templates-tax.json` - Title 26 (income, deductions, credits)
- [ ] `templates-procedure.json` - Titles 28 (rules of procedure)
- [ ] `templates-regulatory.json` - Agency rulemaking patterns
- [ ] `templates-benefits.json` - Entitlement programs

---

## 📈 Projections

Based on Title 18's 13:1 ratio:

| Scenario | Compressed Size | Notes |
|----------|-----------------|-------|
| Optimistic (15:1) | 5.3M tokens | Heavy templating |
| Expected (11:1) | 7.3M tokens | Mixed content |
| Conservative (8:1) | 10M tokens | Less repetitive titles |

### Biggest Challenges
1. **Title 26 (IRC)** - 10,000+ sections, complex cross-references
2. **Title 42 (Public Health)** - Very diverse content
3. **Title 10 (Armed Forces)** - UCMJ + procurement + benefits

---

## 📁 File Structure

```
usc/
├── PROGRESS.md           # This file
├── README.md             # Compression methodology
├── tags/
│   └── provider.json     # Master index
└── udt/
    ├── definitions.json  # Cross-title definitions
    ├── phrases.json      # Common phrase tokens
    ├── templates.json    # General templates
    ├── templates-criminal.json  # Title 18 templates
    ├── title-01.json     # Title 1 (complete)
    ├── title-18.json     # Title 18 Part 1
    ├── title-18-pt2.json # Title 18 Part 2
    └── title-18-pt3.json # Title 18 Part 3
```

---

## 🎯 Milestones

- [x] Proof of concept (Title 1)
- [x] Stress test (Title 18 - partial)
- [ ] Complete Title 18 (all 123 chapters)
- [ ] Encode Title 28 (Judiciary)
- [ ] Encode Title 11 (Bankruptcy)
- [ ] Create tax templates (Title 26)
- [ ] 10% of USC encoded
- [ ] 25% of USC encoded
- [ ] 50% of USC encoded
- [ ] Full USC encoded

---

## 📝 Notes

### Why This Works
1. **Legal code is formulaic** - Same patterns repeat thousands of times
2. **Definitions are reused** - "Person" defined once, used everywhere
3. **Penalties are standardized** - Class A-E felonies, misdemeanors
4. **Cross-references are common** - Pointers instead of duplication

### Limitations
- Some nuance lost in compression
- Complex subsection structures simplified
- Annotations/notes not included
- Not a substitute for official text

---

*Last updated: 2024-12-21*
*Encoding by: Claude + ISA-95/88 UDT methodology*
