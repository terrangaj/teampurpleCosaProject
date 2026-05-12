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
        +checkEmail(email:string)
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
         +renderRegisterPage(element:HTMLElement,title:string,pageNum:int):HTMLElement
    }
    
    LoginPage --> UserService : uses
    RegisterPage --> UserService : uses
    UserService --> UserList : uses

    

%%----------------------- MERMAID MARKUP ABOVE --------------------%%    
```