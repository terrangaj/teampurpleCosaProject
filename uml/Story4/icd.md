# UML Class Diagram for Examples

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#732181","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
classDiagram
%%  direction LR

%% ------------------ MODELS -----------------

    class User{
        <<model>>
        id: string
        email: string
        password: string
        gamerTag: string
        profilePictureId: int 
    }

%% ------------------ VIEWS ------------------
    class CrapsPage{
        <<view>>


    }


    ```