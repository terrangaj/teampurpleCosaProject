# UML Class Diagram for Examples

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
    direction LR

    class UserService {
        <<service>>
        +login(email:string, password:string)
        +register(user:User[])
        +logoutUser() void
        +getUser(): JSON data
        +getGlobal(game, params): JSON data
        +getPersonal(game): Array[]
    }

    class UserList {
        +registerUser(User[]:user)
        +checkUser(email:string, password:string)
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

    class LoginPage {
        +renderLoginPage(element:HTMLElement, title:String, pageNum:int)
        :HTMLElement
    }

    class RegisterPage {
         +renderRegisterPage(element:HTMLElement,title:string):HTMLElement
         +validate(password:String, confirmPassword:string) boolean
    }

    class LeaderboardPage{
        +renderLeaderboard(element:HTMLElement,params:params[]):HTMLElement
        
    }

    class LeaderboardList{
        +renderLeaderboardList(element:HTMLElement,params:params[]):HTMLElement
    }

    class ScoresService{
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

%% Relationships
leaderboard-page --> leaderboard-list : implements 
leaderboard-page --> scores-service: uses
LoginPage --> UserService : uses
RegisterPage --> UserService : uses
YahtzeeCountPage --> YahtzeeScoreChart : uses
YahtzeeCountPage --> ScoreService : uses
NavBar <-- ProfilePage: layout
PersonalLeaderboard <-- ProfilePage: layout
ProfilePage --> UserService: fetches data
UserService --> User: uses
%%----------------------- MERMAID MARKUP ABOVE --------------------%%
```
