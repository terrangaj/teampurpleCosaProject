
# Entity Relation Diagram (ERD) db-for-api.json
```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
erDiagram
    user {
        int id PK
        string gamerTag
        string email
        string password
        int avatarId 
    }

%%----------------------- MERMAID MARKUP ABOVE --------------------%%    
```
NOTE:  