# UML Class Diagram for Team Purple

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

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
        +getScore(title:String) Object
        +saveScore(score: Object)
    }

    class CrapsPage {
        +renderCrapsPage(element: HTMLElement, params: Object) HTMLElement
    }

    class NavBar {
        +renderNavBar(element: HTMLElement, params: Object) HTMLElement
    }

%%Relationships
    NavBar <-- CrapsPage : layout
    CrapsPage --> ScoreService : reads and writes score
    CrapsPage --> ScoreDisplay : renders score
    YahtzeeCountPage --> YahtzeeScoreChart : uses
    YahtzeeCountPage --> ScoreService : uses
```
