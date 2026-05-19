# Simplified Sequence Diagram : Shopper views a list of products

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram

    class CrapsPage{
        +renderCrapsPage(element: HTMLElement, params: Object) HTMLElement
    }

    class NavBar {
        +renderNavBar(element: HTMLElement, params: Object) HTMLElement
    }

    class DiceRoller{
        +createDiceRender(element: HTMLElement, params: Object, diceArray: int[]) HTMLElement
    }

    class CrapsScorer {
        +evaluateRoll(diceArray: int[], point: int) Object
        +isNaturalWin(total: int) bool
        +isCrapsLoss(total: int) bool
        +isPointWin(total: int: point: int) bool
    }

    %% Relationships
    NavBar <-- CrapsPage : layout
    CrapsPage --> DiceRoller : uses
    CrapsPage --> CrapsScorer : evaluates roll


```