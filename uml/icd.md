# UML Class Diagram for Examples

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
    direction LR

    class UserService {
        +login(email:string, password:string)
        +register(user:User[])
        +getCurrentUser() User
        +logoutUser() void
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
LoginPage --> UserService : uses
RegisterPage --> UserService : uses
YahtzeeCountPage --> YahtzeeScoreChart : uses
YahtzeeCountPage --> ScoreService : uses
%%----------------------- MERMAID MARKUP ABOVE --------------------%%
```
