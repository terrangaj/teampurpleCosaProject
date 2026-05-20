```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
erDiagram
    yahtzee_count_score {
        int statId PK
        String userId FK
        String game
        int score
        Date dateAchieved
    }

    CrapsGlobalScores {
        int statId PK
        string userId FK
        int score
        date dateAchieved
    }

    YahtzeeCountGlobalScores {
        int statId PK
        string userId FK
        int score
        date dateAchieved
    }

    User {
    %% The full user data for the profile page is taken from the local storage
    %% that is made when after user login
        string userId PK
    }

    User ||--o{ CrapsGlobalScores: has
    User ||--o{ YahtzeeCountGlobalScores: has
```
