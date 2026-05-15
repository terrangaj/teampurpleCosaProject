# UML Class Diagram for Examples

````mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

<<<<<<< HEAD:uml/Story 8/icd.md
%% ------------------ MODELS -----------------

class CrapsPage {
=======
class CrapsPage{
>>>>>>> adbfba7d18c3e91173a906aea55f57c5a4a59e57:uml/Story4/icd.md
    +renderCrapsPage(element: HTMLElement, params: Object) HTMLElement
}

class NavBar {
    +renderNavBar(element: HTMLElement, params: Object) HTMLElement
}

<<<<<<< HEAD:uml/Story 8/icd.md
class ScoreService {
    +getScore() Object
    +saveScore(score: Object)
}

class ScoreDisplay {
    +renderScoreDisplay(element: HTMLElement, score: Object) HTMLElement
}


%%Relationships
    NavBar <-- CrapsPage : layout
    CrapsPage --> ScoreService : reads and writes score
    CrapsPage ->> ScoreDisplay : renders score
```
=======
class DiceRoller {
    +createDiceRender(element: HTMLElement, params: Object, diceArray: int[]) HTMLElement
    -rollDie()
}

class CrapsScorer{
    +evaluateRoll(diceArray: int[], point: int) Object
    +isNaturalWin(total: int) boolean
    +isCrapsLoss(total: int) boolean
    +isPointWin(total: int, point: int) boolean
}

%% Relationships

NavBar <-- CrapsPage : layout
CrapsPage --> DiceRoller: uses
CrapsPage --> CrapsScorer : evaluates roll


    ```
````
>>>>>>> adbfba7d18c3e91173a906aea55f57c5a4a59e57:uml/Story4/icd.md
