
# Entity Relation Diagram (ERD) db-for-api.json
```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
erDiagram
    User {
        int id PK
        int isAdmin
        int avatarId 
        string gamerTag
        string email
        string password
    }

    YahtzeeCountScore {
        int id PK
        int userId FK
        int score
        Date dateAchieved
    }

    CrapsGlobalScores{
        int id PK
        int userId FK
        int score
        Date dateAchieved
    }

    Users{
        int id PK
        String avatar
        String gamerTag
    }
%%Relationships
# Entity Relation Diagram (ERD) db-for-api.json
```

