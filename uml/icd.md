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

    class UserService {
        +login(email:string, password:string)
        +register(user:User[])
        +getCurrentUser() User
        +logoutUser() void
    }

    class dbAPI {
        +GET /users?email,password User[]
        +GET /users?email User[]
        +POST /users(user:User) User
    }
    class UserList {
        +registerUser(User[]:user)
        +checkUser(email:string, password:string)
    }

    class LoginPage {
        +renderLoginPage(element:HTMLElement, title:String, pageNum:int)
        :HTMLElement
    }

    class RegisterPage {
         +renderRegisterPage(element:HTMLElement,title:string):HTMLElement
         +validate(password:String, confirmPassword:string) boolean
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
    NavBar <-- CrapsPage : layout
    CrapsPage --> DiceRoller : uses
    CrapsPage --> CrapsScorer : evaluates roll
    LoginPage --> UserService : uses
    RegisterPage --> UserService : uses
    UserService --> dbAPI : calls
    dbAPI ->> User : returns
    YahtzeeCountPage --> YahtzeeScoreChart : uses
    YahtzeeCountPage --> ScoreService : uses



%%----------------------- MERMAID MARKUP ABOVE --------------------%%
```
