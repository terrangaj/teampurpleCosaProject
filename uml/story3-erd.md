
# Entity Relation Diagram (ERD) db-for-api.json
```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
erDiagram
    %% example1
    user_1 {
        int user_id PK
        int avatar_id FK
        int craps_score_id
        int yahtzee_count_score_id
        string gamer_tag
        string email
        string password
    }
    avatar_1 {
        int avatar_id PK
        int user_id 
        string img_src
    }

    %% example2
    user_2 {
        int user_id PK
        string gamer_tag
        string email
        string password
        string avatar_img_src 
    }

    %% coordinate w/ leaderboard story members for scores table?
    %% tentative:
    craps_score {
        int craps_score_id PK
        int user_id FK
    }

    yahtzee_count_score {
        int yahtzee_count_score_id PK
        int user_id FK
    }

    %% Relationships
    user_1 o{--|| avatar_1 : "uses"

    user_1 ||--o{ craps_score : "has"
    user_1 ||--o{ yahtzee_count_score : "has"

    user_2 ||--o{ craps_score : "has"
    user_2 ||--o{ yahtzee_count_score : "has"

%%----------------------- MERMAID MARKUP ABOVE --------------------%%    
```
NOTE: Example 1: having a separate avatar table might be redundant ?  