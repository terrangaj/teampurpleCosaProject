/*
    Filename:    personal-leaderboard.js
    Student:     
    Course:      COSA 195 (Systems Project)
    Date:        2026-05-15
    Purpose:     Test Personal Leaderboard
*/

import renderPersonalLb from "../../src/components/personal-leaderboard";
import testScores from '../fixtures/craps-global-scores.json'

describe("Personal leaderboard component test", () => {
    it('displays the scores properly when loaded', () => {
        cy.mount(renderPersonalLb, )
    })
})