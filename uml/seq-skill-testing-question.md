# Simplified Sequence Diagram : User views a fact and answers a skill testing question on Craps

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
sequenceDiagram
title: User gets a fact and answers a skill testing question on Craps

    actor u as Player
    participant craps as CrapsPage<br><<view>>
    participant f as FactDisplay<br><<component>>
    participant stq as SkillTestingQuestion<br><<component>>
    participant fs as FactService<br><<service>>
    autonumber

    u->>craps: Navigates to page
    activate craps

    %% Get the facts for a category from facts service
    craps->>fs: getFacts(category)
    activate fs
    fs-->>craps: facts:Object
    deactivate fs

    %% Create the fact component to render the facts,
    %% params contains the object holding all the facts
    craps->>f: renderFact(element, params)
    activate f
    f-->>craps: element:HTMLElement

    %% Also prep the skill testing question component
    craps->>stq: renderSkillTestingQuestion(element, params)
    activate stq
    stq-->>craps: element:HTMLElement

    %% User interacts with the game (rolling) and the fact updates
    u->>craps: User rolls dice
    craps->>f: updateFact(element)
    f-->>craps: fact:String
    deactivate f

    %% User completes the game and is prepared to submit score
    u->>craps: User gets new personal best
    craps->>stq: showSkillTestingQuestion(element, correctAnswer, incorrectAnswer)
    stq->>stq: getRandomQuestion()
    stq-->>stq: questionObject:Object

    u->>stq: User selects answer
    stq->>stq: validateAnswer(answer)
    stq-->>stq: correct:boolean
    %% This is what showSkillTestingQuestion will return
    alt User selects correct answer
        stq->>stq: Submits score
    else User selects incorrect answer
        stq->>stq: Doesn't submit score
    end

    stq-->>craps: "Modal Shown"

    deactivate stq
    deactivate craps






```
