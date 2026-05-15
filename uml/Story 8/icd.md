# UML Class Diagram for Examples

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

%% ------------------ MODELS -----------------

class CrapsPage {
    +renderCrapsPage(element: HTMLElement, params: Object) HTMLElement
}

class NavBar {
    +renderNavBar(element: HTMLElement, params: Object) HTMLElement
}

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
