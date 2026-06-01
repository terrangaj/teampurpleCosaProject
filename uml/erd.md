# Entity Relation Diagram (ERD) db-for-api.json

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
erDiagram
    CrapsGlobalScores {
      int id PK
      string userId FK
      int score
      date dateAchieved
    }

    PigGlobalScores {
      int id PK
      string userId FK
      int score
      date dateAchieved
    }

    BigPigGlobalScores {
      int id PK
      string userId FK
      int score
      date dateAchieved
    }

    YahtzeeCountGlobalScores {
      int id PK
      string userId FK
      int score
      date dateAchieved
    }


    Rounds {
        int id PK
        int roundNumber
        int point
        string outcome
    }

    Rolls {
        int id PK
        int roundID FK
        int rollNumber
        int die1
        int die2
        int total
    }



    User {
        string id PK
        int isAdmin
        string profilePicture
        string gamerTag
        string email
        string password
    }
    
    %% Relationships
    User ||--o{ CrapsGlobalScores: "has"
    User ||--o{ YahtzeeCountGlobalScores: "has"
```
