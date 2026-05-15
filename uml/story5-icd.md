# UML Class Diagram for Examples

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

    class leaderboard-page{
        +renderLeaderboard(element:HTMLElement,params:params[]):HTMLElement
        
    }

    class leaderboard-list{
        +renderLeaderboardList(element:HTMLElement,params:params[]):HTMLElement
    }

    class scores-service{
        +getGlobalThree(game:String,params:params[]):score[]
    }

    class db-for-api{
        -CrapsGlobalScores:scores[]
        -YahtzeeCountGlobalScores;scores[]
    }

    class score{
        -scoreid:int
        -user:user
        -game:String
        -score:int
        -dateAchieved

        +score(scoreId:int,user:user,game:string,score:int,dateAchieved:date)   


    }

    




%% Relationships
leaderboard-page --> leaderboard-list : implements 
leaderboard-page --> scores-service: generates
scores-service --> db-for-api: fetches
db-for-api --> score: uses


    
    



%%----------------------- MERMAID MARKUP ABOVE --------------------%%    
```