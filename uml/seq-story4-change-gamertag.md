# Story 4 Sequence Diagram: User changes profile gamertag

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

sequenceDiagram
title: User changes profile gamertag

   actor u as User
   participant app as App<br><view>
   participant pe as ProfileEdit<br><<component>>
   participant pes as ProfileEditService <br><<service>>
   participant db as DbForApi<br><<database>

   u->>app: navigates to a page
   
   app->>pe: changeGamertag(oldGamertag,newGamertag)
   activate pe
   
   pe->>pe: validateGamertag(newGamertag)
   
   loop until valid
        alt Gamertag does not meet guidelines
                pe-->>pe: Gamertag is not valid

        else
                pe-->>pe: Gamertag is valid
        end
    end

    pe->> pes: modifyGamertag(oldGamertag,newGamertag)
    activate pes

    pes->>db: Post(searchQuery,newGamertag)
    alt gamertag could not update
        db-->>pes: boolean is false
    else
        db-->>pes: boolean is true
    end

    pes-->>pe: boolean
    deactivate pes

    pe-->>app: comfirmation message
    deactivate pe
    app-->>U: displays message 

```
