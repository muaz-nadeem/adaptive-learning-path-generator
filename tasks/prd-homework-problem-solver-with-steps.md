## Introduction/Overview

The **Homework Problem Solver with Steps** is an AI-powered assistant where students input a math or physics problem and receive a clear, step-by-step solution with explanations. It targets **primary through university-intro level** learners and focuses on helping students understand the reasoning behind each step rather than just seeing the final answer. The system also reinforces learning by generating similar practice problems that students can attempt on their own.

## Goals

1. Help students **understand** how to solve math and physics problems across school and intro-university levels.
2. Provide **clear, exam-appropriate step-by-step solutions** that are also intuitive and easy to follow.
3. For each problem, **explain the reasoning** behind each step in student-friendly language.
4. **Highlight key concepts** and formulas used so students can connect problems to underlying theory.
5. Generate at least **two similar practice problems** per input to reinforce learning.
6. Enable students to **successfully solve similar problems on their own** after using the tool.

## User Stories

1. **Student – understanding a specific homework problem**
   - As a student, I want to paste or type a math/physics problem so that I can see a step-by-step solution that I can follow.
2. **Student – learning the reasoning**
   - As a student, I want each step to include a short explanation of *why* that step is taken so I can understand the logic, not just copy the method.
3. **Student – learning key concepts**
   - As a student, I want the system to point out and briefly explain the key concepts and formulas being used so I can revise those concepts.
4. **Student – practicing similar problems**
   - As a student, I want the system to generate 2 similar practice problems (without full solutions by default) so I can check if I’ve really understood the method.
5. **Student – checking my understanding**
   - As a student, I want the option to reveal hints or full solutions for the generated practice problems so that I can compare my attempt against the correct method.
6. **Teacher / Tutor – checking alignment**
   - As a teacher, I want the solution steps to be aligned with standard school/board marking schemes so that students practicing with this tool are well-prepared for exams.

## Functional Requirements

### 1. Problem Input

1.1 The system must allow the user to input a math or physics problem as **plain text**.  
1.2 The system should support problems from **primary, middle, high school, and intro-university** levels.  
1.3 The system should accept problems for **both math and physics** (e.g., algebra, geometry, basic calculus, kinematics, forces).  
1.4 The system should validate that the input is non-empty and provide a user-friendly error message if the input is blank or obviously not a problem statement.

### 2. Problem Understanding and Classification

2.1 The system should attempt to **classify the subject** (math vs physics) based on the text of the problem.  
2.2 The system should attempt to **infer the difficulty/grade band** (e.g., primary/middle, high school, intro-university) from the problem content.  
2.3 The classification (subject and level) should be stored for use in solution style and in generating similar problems.  
2.4 (Optional for v1) The inferred subject and level may be displayed to the user (e.g., as a small label) so they can see how the system interpreted the problem.

### 3. Step-by-Step Solution Generation

3.1 For each valid problem, the system must generate a **step-by-step solution**, where each step is a separate, clearly numbered or bullet-listed item.  
3.2 Each step must include:
   - 3.2.1 The **mathematical/physical operation** performed (e.g., “Rearrange the equation to isolate x”).  
   - 3.2.2 The **resulting intermediate expression/value** (when applicable).  
   - 3.2.3 A **short, student-friendly explanation** of *why* this step is taken (reasoning).
3.3 The tone of the explanation should be a **mix of exam-focused and intuitive**:
   - 3.3.1 Sufficiently formal to match typical marking schemes.  
   - 3.3.2 Simple, conversational language where possible for understanding.
3.4 The final step must clearly present the **final answer** and, when relevant, **units** (e.g., m/s, N, J).  
3.5 The solution should avoid unnecessary complexity; it should follow **standard school methods** that students are likely to be taught.  
3.6 If the problem is ambiguous or missing information, the system must:
   - 3.6.1 State the ambiguity clearly.  
   - 3.6.2 Either request clarification (if the UX supports it) or state reasonable assumptions explicitly before solving.

### 4. Reasoning Explanations

4.1 For each step, the system must include an explanation that addresses **“why this step?”** in 1–3 short sentences.  
4.2 Explanations should avoid heavy jargon and, when technical terms are required, provide a quick definition or restatement in simpler terms.  
4.3 For physics problems, explanations should connect steps to **physical intuition** when relevant (e.g., “We use conservation of energy because no non-conservative forces are doing work.”).  
4.4 The system should avoid contradictory or circular explanations (e.g., “We do this step because we do this step”).  
4.5 Explanations must be consistent with the **identified level** (younger students get simpler language and fewer symbols; older students can handle more notation).

### 5. Highlighting Key Concepts

5.1 For each solved problem, the system must identify at least **one key concept** (e.g., Pythagorean theorem, Newton’s Second Law, simultaneous equations).  
5.2 For each key concept, the system must provide:
   - 5.2.1 The **name** of the concept or rule.  
   - 5.2.2 A **brief description** (1–3 sentences) of what it means.  
   - 5.2.3 (If relevant) The **core formula or relationship** (e.g., \( F = ma \), \( a^2 + b^2 = c^2 \)).
5.3 Key concepts should be presented in a visually distinct way in the UI (e.g., a “Key Concept” box or section).  
5.4 When multiple concepts are involved in a problem, the system should list all major ones but **prioritize the most central one** in the explanation.  
5.5 The system should reuse consistent, curriculum-aligned terminology for concepts so students recognize them from class.

### 6. Generating Similar Practice Problems

6.1 For each original problem, the system must generate **at least two similar practice problems**.  
6.2 Similar problems must:
   - 6.2.1 Use the **same underlying concept(s)** as the original problem.  
   - 6.2.2 Have **different numbers, contexts, or wording** so they are not simple copies.  
   - 6.2.3 Match the **approximate difficulty level** of the original problem.
6.3 By default, the practice problems should be shown **without full solutions**, to encourage the student to attempt them.  
6.4 For each practice problem, the system must optionally be able to provide:
   - 6.4.1 A short **hint**.  
   - 6.4.2 A full **step-by-step solution with reasoning**, similar to the original problem.
6.5 Practice problems should be numbered and clearly labeled as “Practice Problem 1” and “Practice Problem 2”.  
6.6 Where appropriate, practice problems may slightly **scaffold difficulty** (e.g., first one slightly easier, second one similar or slightly harder).

### 7. User Interface and Interaction (High-Level)

7.1 The main screen must provide:
   - 7.1.1 A text input area for the problem.  
   - 7.1.2 A clear **“Solve”** action (button).  
   - 7.1.3 A results section showing:  
       - Original problem (for reference)  
       - Step-by-step solution  
       - Reasoning/explanations  
       - Key concepts  
       - Practice problems
7.2 The step-by-step solution must be visually separated (e.g., numbered list with spacing) for readability.  
7.3 Key concepts should appear in a dedicated sub-section under the solution.  
7.4 Practice problems should appear below the main solution, each with buttons/links to **“Show hint”** and **“Show solution”** (if implemented in v1).  
7.5 Error states (e.g., invalid input, internal errors) must display a clear message and allow the student to try again easily.

### 8. Performance and Reliability

8.1 For typical school-level problems, the system should return a solution within a **few seconds** under normal conditions.  
8.2 If the system cannot solve a problem, it must:
   - 8.2.1 Inform the user that it could not confidently solve the problem.  
   - 8.2.2 Avoid hallucinating clearly incorrect mathematics or physics.  
   - 8.2.3 Where possible, still identify relevant concepts or suggest a simpler related problem.
8.3 The system should be designed so that **future enhancements** (e.g., diagrams, multi-step conversations) can be added without major rewrites.

## Non-Goals (Out of Scope for Now)

1. Providing **interactive diagrams or graphs** (text-based solutions only for v1).  
2. Supporting **very advanced university topics** (e.g., advanced calculus, quantum mechanics, advanced electromagnetism).  
3. Detailed **curriculum alignment per country/board** (e.g., tagging each problem as “Cambridge IGCSE” vs “Punjab Board”) beyond general school/intro-university levels.  
4. User accounts, progress dashboards, or long-term analytics (basic anonymous usage for now).  
5. Handling multi-part, multi-page exam papers as a single flow (v1 focuses on one problem at a time).

## Design Considerations (Optional)

1. Keep the UI **simple and focused**: input at the top, results below, minimal distractions.  
2. Use clear visual hierarchy for:
   - Problem statement  
   - Steps and reasoning  
   - Key concepts  
   - Practice problems
3. Consider a **“student-friendly” tone** for explanations and avoid intimidating blocks of text.  
4. Ensure layout works well on **mobile screens**, as many students may access the tool from phones.  
5. Allow easy copying of the original problem and/or solution if students want to paste into notes.

## Technical Considerations (Optional)

1. The core solution engine should:
   - 1.1 Be able to parse natural-language math/physics problems.  
   - 1.2 Generate structured output (steps, explanations, concepts, practice problems) in a consistent schema for the frontend to render.
2. Consider a modular design where:
   - 2.1 **Problem understanding/classification**, **solution generation**, **concept extraction**, and **practice problem generation** are separable components.  
   - 2.2 Each component can be iteratively improved without breaking the others.
3. Logging should capture:
   - 3.1 Problem text (with privacy safeguards).  
   - 3.2 Generated solution structure.  
   - 3.3 Basic usage analytics (e.g., how many problems solved, how often practice solutions are revealed) for future evaluation of success metrics.
4. The system should be designed with **safety checks** to avoid producing harmful or inappropriate content, even when problems are phrased badly or off-topic.

## Success Metrics

1. **Understanding**: A majority of students self-report (via simple thumbs up/down or a quick prompt) that “This explanation helped me understand how to solve similar problems.”  
2. **Transfer to practice**: A high proportion of students can correctly solve at least one of the generated practice problems after viewing the worked example.  
4. **Engagement**: Students use the tool for **multiple problems per session**, indicating it is useful and easy to use.  
5. **Error rate**: Low incidence of major incorrect or misleading solutions, with internal review targeting a predefined quality threshold.

## Open Questions

1. Should the system explicitly show the **detected level** (primary/middle, high school, intro-university) to the student, or keep this internal? 
keep this internal

2. Should there be a **toggle** between “short exam-style solution” and “detailed intuitive explanation” for advanced students? 
not for now

3. How strict should the system be about **sticking to board-specific methods** (e.g., particular factorization techniques or preferred notations)?  
use the best practices unless mentioned

4. Should the practice problems always have the option to reveal **full solutions**, or should some remain hint-only to encourage independent work?  
first give hints (2-3), then reveal full solution

5. How will feedback from teachers and students be **collected and incorporated** into future iterations of the solver?
skips this for now

