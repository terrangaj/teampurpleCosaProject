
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
        int statId PK
        Object user
        String game
        int score
        Date dateAchieved
    }

%%----------------------- MERMAID MARKUP ABOVE --------------------%%    
```

