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
    }

    class ProfilePage {
        <<view>>
        +renderProfilePage(element:HTMLElement,title:string):HTMLElement
    }

    class NavBar {
        <<component>>
        +renderNavBar(element:HTMLElement, paramsObject):HTMLElement
    }

    class PersonalLeaderboard {
        <<component>>
        +renderPersonalLbList(element, params):HTMLElement
    }


    class User {
        <<model>>
        id: string
        email: string
        password: string
        gamerTag: string
        profilePicture: String
        isAdmin: int
    }

    class UserService {
        <<service>>
        +getUser(): JSON data
        +logoutUser():
        +getGlobal(game, params): JSON data
        +getPersonal(game): Array[]
    }

    %% Relationships
    NavBar <-- ProfilePage: layout
    PersonalLeaderboard <-- ProfilePage: layout

    ProfilePage --> UserService: fetches data
    UserService --> User: uses

    YahtzeeCountPage --> YahtzeeScoreChart : uses
    YahtzeeCountPage --> ScoreService : uses
