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
        +renderYahtzeeCountPage(element:HTMLElement, title:String)
        :HTMLElement
    }

    class YahtzeeScoreChart {
        +scoreChart: String[] 
        +renderYahtzeeScoreChart(element:HTMLElement):HTMLElement
        +updateYahtzeeScoreChart(
        +createScoreCategory(String)
        -updateScore(diceRoll:int[], scoreSelection:int):int
        -displayDiceRoll(diceRoll:int[]):HTMLElement
    }

    %% Relationships
    YahtzeeCountPage --> YahtzeeScoreCount : uses

``` 
