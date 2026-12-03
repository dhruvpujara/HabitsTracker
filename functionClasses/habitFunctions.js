const { Habbit1, Habbit2 } = require('../model/habbit');
const HelperFunctions = require('./helperFunctions');

const helperFunctions = new HelperFunctions()

class habitFunctions {

    // for finding the habits from the database
    findHabitFunction = async (habitId) => {
        let habit = null

        if (habit == null) {
            habit = await Habbit1.findById(habitId)
        }
        if (habit == null) {
            habit = await Habbit2.findById(habitId)
        }

        if (!habit) {
            return res.status(500).json({ message: "habit not found" });
        }


        return habit;
    }

    // find habit by name 

    findHabitByName = async (habitName, req, res) => {
        let habit = null
        console.log(habitName)

        if (habit == null) {
            habit = await Habbit1.findOne({ habitName })
        }
        if (habit == null) {
            habit = await Habbit1.findOne({ habitName })
        }

        if (!habit) {
            return res.status(500).json({ message: "habit not found" });
        }

        console.log(habit);
        return habit;
    }

    // calcuates if the given targets is completed for the function for different frequency period

    checkStatusAndUpdate = async (habit) => {

        let totalCompletionScore = 0;
        const today = await helperFunctions.getToday();


        const habitFound = await this.findHabitFunction(habit)

        if (habitFound.habitType == "yes or no") {

            switch (habitFound.frequency) {
                case "daily":
                    if (habitFound.completedDates.includes(today)) {
                        habitFound.isCompletedToday = true;
                        totalCompletionScore += 100; // Fully completed = 100%
                        await habitFound.save();
                    } else {
                        habitFound.isCompletedToday = false;
                        totalCompletionScore += 0; // Not completed = 0%
                        await habitFound.save();
                    }
                    break;

                case "weekly":
                    let Monday = await helperFunctions.getLastMonday()

                    if (habitFound.completedDates.includes(Monday)) {
                        habitFound.isCompletedToday = true;
                        totalCompletionScore += 100; // Fully completed = 100%
                        await habitFound.save();
                    } else {
                        habitFound.isCompletedToday = false;
                        totalCompletionScore += 0; // Not completed = 0%
                        await habitFound.save();
                    }
                    break;

                case "monthly":
                    let firstDayOfMonth = await helperFunctions.getFirstDateOfMonth()

                    if (habitFound.completedDates.includes(firstDayOfMonth)) {
                        habitFound.isCompletedToday = true;
                        totalCompletionScore += 100; // Fully completed = 100%
                        await habitFound.save();
                    } else {
                        habitFound.isCompletedToday = false;
                        totalCompletionScore += 0; // Not completed = 0%
                        await habitFound.save();
                    }
                    break;
            }

        } else {
            // Calculate raw percentage
            let rawPercentage = habitFound.target > 0
                ? ((habitFound.achievedTarget / habitFound.target) * 100)
                : 0;

            // CAP THE PERCENTAGE AT 100% - THIS IS THE KEY CHANGE!
            let cappedPercentage = Math.min(rawPercentage, 100);

            // Store the capped percentage
            habitFound.todaysPercentage = rawPercentage
            await habitFound.save();

            // Add this habit's capped percentage to the total score
            totalCompletionScore += cappedPercentage;
        }

        return totalCompletionScore;
    }

}

module.exports = habitFunctions;