# UML Class Diagram for Examples

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

    class LoginRegisterPage {
        +renderLoginRegisterPage(element:HTMLElement,title:string,pageNum:int):HTMLElement
    }

    %% Following components design, WIP
    class LoginBox {
        +renderLoginBox():
    }

    class RegisterBox {
        +renderRegisterBox():
    }


    %% Relationships
    %% NavBar <-- ProductPage : layout
    %% NavBar <-- CounterPage : layout
    %% NavBar <-- MemoryPage : layout
    
    LoginRegisterPage --> LoginBox : uses
    LoginRegisterPage --> RegisterBox : uses
    

%%----------------------- MERMAID MARKUP ABOVE --------------------%%    
```