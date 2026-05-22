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
    
    LoginPage --> UserService : uses
    RegisterPage --> UserService : uses
    UserService --> dbAPI : calls
    dbAPI --> User : returns
    
    YahtzeeCountPage --> YahtzeeScoreChart : uses
    YahtzeeCountPage --> ScoreService : uses

%%----------------------- MERMAID MARKUP ABOVE --------------------%%    
```
