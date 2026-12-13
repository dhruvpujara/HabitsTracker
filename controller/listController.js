const User = require('../model/userModel');
const HabitFunctions = require('../functionClasses/habitFunctions');
const HelperFunctions = require('../functionClasses/helperFunctions')
const HabbitSchema = require('../model/habbit');


const habitFunctions = new HabitFunctions();
const helperFunctions = new HelperFunctions();
module.exports.addHabbit = async (req, res) => {
    try {

        const { habitName, habitType, habitQuestion, measurementUnit, frequency, icon, iconColor, target, alternativeHabit } = req.body;


        if (!habitName || !habitQuestion || !frequency || !icon || !iconColor) {
            res.redirect("/addHabit")
        }

        if (habitType == "measurable") {
            if (!measurementUnit || !target) {
                res.redirect("/addHabit")
            }
        }

        const userId = req.user.userId;
        const user = await User.findById(userId);
        let alternativeHabitId, habitData;

        if (alternativeHabit) {
            alternativeHabitId = await habitFunctions.findHabitByName(alternativeHabit);
        }

        if (habitType == "yes or no") {

            habitData = {
                habitName: habitName,
                habitType: habitType,
                frequency: frequency,
                habitQuestion: habitQuestion,
                icon: icon || 'check_circle',
                iconColor: iconColor || '#6366f1',
                target: target || 1,
                alternative: alternativeHabitId || null
            };

        } else {

            habitData = {
                habitName: habitName,
                habitType: habitType,
                habitQuestion: habitQuestion,
                measurementUnit: measurementUnit || null,
                frequency: frequency,
                icon: icon || 'check_circle',
                iconColor: iconColor || '#6366f1',
                target: target || null,
                alternative: alternativeHabitId || null
            };

        }

        const habbit = new HabbitSchema(habitData);
        await habbit.save();
        await user.habbits.push(habbit._id);
        await user.save().then(() => {
            res.redirect('/habits');
        });

    } catch (error) {
        console.error('Error adding habit:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports.habitUpdate = async (req, res) => {
    try {
        const { habitId, completed, achievedTarget } = req.body;

        let today = await helperFunctions.getToday();
        const habit = await habitFunctions.findHabitFunction(habitId)

        // if habit type is completed or not
        if (habit.habitType == "yes or no") { // completed or not block starts here

            if (completed) {
                // prevent duplicate dates
                if (!habit.completedDates.includes(today)) {
                    habit.completedDates.push(today);
                }
            } else {
                // remove date cleanly
                habit.completedDates = habit.completedDates.filter(
                    date => date !== today
                );
            }

        } // completed or not block ends here

        // if habit is measurable in units 
        if (habit.habitType == "measurable") {
            habit.achievedTarget = achievedTarget;
            habit.completedDates[today] = achievedTarget;
            habit.markModified('completedDates');
            if (achievedTarget >= habit.target) {
                habit.isCompletedToday = true;
            } else {
                habit.isCompletedToday = false;
            }
        }

        // if an alternative habit mark them completed as well
        // if (habit.alternative.length > 0) {
        //     console.log("alternative block starts")
        //     let alternatives = habit.alternative;
        //     for (alternative of alternatives) {
        //         let alternateHabit = null;

        //         alternateHabit = await habitFunctions.findHabitFunction(alternative)
        //         console.log(alternateHabit)

        //         if (!alternateHabit) {
        //             res.status(200).json({ message: "Unabble to find the habit", habit })
        //         }

        //         alternateHabit.isCompletedToday = true;

        //         await alternateHabit.save();
        //         if (completed) {
        //             // prevent duplicate dates
        //             if (!alternateHabit.completedDates.includes(today)) {
        //                 alternateHabit.completedDates.push(today);
        //             }
        //         } else {
        //             // remove date cleanly
        //             alternateHabit.completedDates = alternateHabit.completedDates.filter(
        //                 date => date !== today
        //             );
        //         }
        //         console.log(alternateHabit)
        //         console.log("alternative block ends")
        //     }
        // }

        await habit.save();

        res.status(200).json({ message: "Habit updated", habit });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};


module.exports.deleteHabit = async (req, res) => {
    const { habitId } = req.body
    const user = await User.findById(req.user.userId)

    user.habbits = user.habbits.filter(habit => habit !== habitId)

    await user.save()
    const habit = await habitFunctions.findHabitFunction(habitId);
    await habit.deleteOne();
    res.redirect("/habits")
}