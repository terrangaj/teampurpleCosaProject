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

    class YahtzeeCountPage {
        +renderYahtzeeCountPage(element:HTMLElement, title:String):HTMLElement
    }

    class YahtzeeScoreChart {
        +categories: String[]
        +categoriesFilled: int
        +renderYahtzeeScoreChart(element:HTMLElement, score:int, addScore:Function, submitScore:Function):HTMLElement
        -updateScore(score: int):int
        -gameOver(): boolean
        -createCategory(category: String): HTMLElement
        -buildScoreObject(score: int): Object
    }

    class ScoreService {
        +uploadYahtzeeCountScore(yahtzeeCountScoreObject: Object) : String
    }

%% Relationships
leaderboard-page --> leaderboard-list : implements 
leaderboard-page --> scores-service: uses
YahtzeeCountPage --> YahtzeeScoreChart : uses
YahtzeeCountPage --> ScoreService : uses
