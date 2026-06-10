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

    User {
        string id PK
        int isAdmin
        string profilePicture
        string gamerTag
        string email
        string password
    }
    Messages {
        string category
        string message
        string link
        string id
    }

    Questions {
      string id PK
      string question
      int correctAnswer
      string factId FK
    }
    Facts {
      string id PK
      string fact
    }
    Answers {
      string id PK
      string questionID FK
      string answer
      int index
    }




    %% Relationships
    User ||--o{ CrapsGlobalScores: "has"
    User ||--o{ YahtzeeCountGlobalScores: "has"
    Questions ||--|| Facts: "Has"
    Questions ||--|{ Answers: "Has"
    User ||--o{ PigGlobalScores: "has"
    User ||--o{ BigPigGlobalScores: "has"
```
