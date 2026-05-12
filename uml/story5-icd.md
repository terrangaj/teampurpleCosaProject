# UML Class Diagram for Examples

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

    class leaderboard-page{
        +init()
        +renderLeaderboardPage()
        :HTMLElement
        +displayYahtzeeCount():HTMLElement
        +displayCraps():HTMLElement

    }

    class leaderboard{
        
        -score:Scores[]
        -title:String

        +renderGlobalThree(Scores[]:score,String:title)
        +
    }

    




%% Relationships
leaderboard-page --> leaderboard : implements 


    
    



%%----------------------- MERMAID MARKUP ABOVE --------------------%%    
```