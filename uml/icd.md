# UML Class Diagram for Team Purple

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

    class YahtzeeCountPage {
        +score: int
        +renderYahtzeeCountPage(element:HTMLElement, title:String):HTMLElement
    }

    class YahtzeeScoreChart {
        +scoreChart: String[]
        +renderYahtzeeScoreChart(element:HTMLElement, score:int, gameActive: boolean, addScore:Function, submitScore:Function):HTMLElement
        -createScoreCategory(category:String, score:int):HTMLElement
        -updateScore(scoreSelection:int):int
    }

    class ScoreService {
        +uploadYahtzeeCountScore(scoreID:int, userID:int, game:String, score:int, dateAchieved:Date)
    }

    %% Relationships
    YahtzeeCountPage --> YahtzeeScoreChart : uses
    YahtzeeCountPage --> ScoreService : uses

```
