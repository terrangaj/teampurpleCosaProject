# Entity Relation Diagram (ERD) db-for-api.json

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
erDiagram

    rounds {
        int id PK
        int roundNumber
        int point
        string outcome
    }

    rolls {
        int id PK
        int roundID FK
        int rollNumber
        int die1
        int die2
        int total
    }

    %%Relationships
    rounds ||--o{rolls : "has"

```
