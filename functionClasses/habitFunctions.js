const HabbitSchema = require('../model/habbit');
const HelperFunctions = require('./helperFunctions');

const helperFunctions = new HelperFunctions()

class habitFunctions {

    // for finding the habits from the database
    findHabitFunction = async (habitId) => {
        let habit = null

        if (habit == null) {
            habit = await HabbitSchema.findById(habitId)
        }

        if (!habit) {
            return res.status(500).json({ message: "habit not found" });
        }

        return habit;
    }

    // find habit by name 

    findHabitByName = async (habitName, req, res) => {
        let habit = null

        if (habit == null) {
            habit = await HabbitSchema.findOne({ habitName })
        }

        if (!habit) {
            return res.status(500).json({ message: "habit not found" });
        }

        return habit;
    }

    // calcuates if the given targets is completed for the function for different frequency period

    checkStatusAndUpdate = async (habit) => {

        let totalCompletionScore = 0;
        const today = await helperFunctions.getToday();
        let Monday = await helperFunctions.getLastMonday();
        let Sunday = await helperFunctions.getLastSunday();
        let firstDayOfMonth = await helperFunctions.getFirstDateOfMonth()
        let lastDayofMonth = await helperFunctions.getLastDayOfMonth();

        const habitFound = await this.findHabitFunction(habit)

        if (habitFound.habitType == "yes or no") {

            const includesDayOrNot = async function (day) { // checkes if the date is included or not
                if (habitFound.completedDates.includes(day)) {
                    habitFound.isCompletedToday = true;
                    totalCompletionScore += 100; // Fully completed = 100%
                    await habitFound.save();
                } else {
                    habitFound.isCompletedToday = false;
                    totalCompletionScore += 0; // Not completed = 0%
                    await habitFound.save();
                }
            }

            switch (habitFound.frequency) {
                case "daily":
                    await includesDayOrNot(today);
                    break;

                case "weekly":
                    await includesDayOrNot(Monday);
                    break;

                case "monthly":
                    await includesDayOrNot(firstDayOfMonth);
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

    trialfunction = async (habit) => {

        let totalCompletionScore = 0;
        let count = 0;
        const today = await helperFunctions.getToday();
        let Monday = await helperFunctions.getLastMonday();
        let Sunday = await helperFunctions.getLastSunday();
        let firstDayOfMonth = await helperFunctions.getFirstDateOfMonth()
        let lastDayOfMonth = await helperFunctions.getLastDayOfMonth();

        const habitFound = await this.findHabitFunction(habit);
        const completedDates = habitFound.completedDates;

        const includesDayOrNot = async function (day) { // checkes if the date is included or not
            let result = null;
            if (habitFound.completedDates.includes(day)) {
                habitFound.isCompletedToday = true;
                await habitFound.save();
                result = true;
            } else {
                habitFound.isCompletedToday = false;
                await habitFound.save();
                result = false;
            }
            return result;
        }

        const countInRange = (completedDates, startKey, endKey) =>
            completedDates.filter((d) => d >= startKey && d <= endKey).length;

        switch (habitFound.frequency) {
            case "daily":
                await includesDayOrNot(today);
                totalCompletionScore = (await includesDayOrNot(today)) ? 100 : 0;
                break;

            case "weekly":

                count = countInRange(completedDates, Monday, Sunday);

                if (count >= habitFound.target) {
                    habitFound.isCompletedToday = true;
                    await habitFound.save();
                    totalCompletionScore = 100;

                } else if (await includesDayOrNot(today)) {
                    totalCompletionScore = 100;
                } else {
                    habitFound.isCompletedToday = false;
                    await habitFound.save();
                    totalCompletionScore = 0;
                }

                break;

            case "monthly":

                count = countInRange(completedDates, firstDayOfMonth, lastDayOfMonth);

                if (count >= habitFound.target) {
                    habitFound.isCompletedToday = true;
                    await habitFound.save();
                    totalCompletionScore = 100;
                } else if (await includesDayOrNot(today)) {
                    totalCompletionScore = 100;
                } else {
                    habitFound.isCompletedToday = false;
                    await habitFound.save();
                    totalCompletionScore = 0;
                }

                break;
        }

        return totalCompletionScore;
    }

} // class ends here



module.exports = habitFunctions;