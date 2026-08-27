# Team Manager App

A simple Team Manager application built with Angular, allowing users to manage a list of team members.

## Features

- Display team members with their name, age, department, and availability status
- Add new team members through a form with validation
- Filter members by department (All, Development, Marketing, Design)
- Switch between Card View and List View
- Toggle member availability status
- Empty state messages when there are no members or no results match the filter

## Angular Concepts Used

- Component state management
- Two-way binding with `[(ngModel)]`
- Event binding with `(click)`
- Angular control flow: `@for`, `@if`, `@switch`

## How to Run

```bash
npm install
ng serve