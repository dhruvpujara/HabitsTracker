const User = require('../model/userModel');
const HabitFunctions = require("../functionClasses/habitFunctions");
const HelperFunctions = require("../functionClasses/helperFunctions")
const { Habbit1, Habbit2 } = require('../model/habbit');

const habitFunctions = new HabitFunctions();
const helperFunctions = new HelperFunctions();


module.exports.getHabits = async (req, res) => {

    let totalHabits = 0;
    let totalCompletionScore = 0;
    const userId = req.user.userId;
    const user = await User.findById(userId);
    const habits = user.habbits;
    let habitsData = [];
    let consistencyMessage = null;

    for (habit of habits) {
        const foundData = await habitFunctions.findHabitFunction(habit)
        habitsData.push(foundData);
    }

    for (habit of habits) {
        totalHabits++;
        const recTotalScore = await habitFunctions.checkStatusAndUpdate(habit);
        totalCompletionScore += recTotalScore;
    }

    // Calculate overall percentage
    let percentage = 0;
    if (totalHabits > 0) {
        percentage = parseFloat((totalCompletionScore / totalHabits).toFixed(2));
    }

    // Consistency messages remain the same...
    if (totalHabits == 0) {
        consistencyMessage = "You haven't created any habits yet. Start your journey today! 🌱";
        percentage = 0;
    } else if (totalHabits > 0) {
        if (percentage == 0) {
            consistencyMessage = "0% consistency. Start your streak today! 🌟";
        } else if (percentage >= 1 && percentage <= 19) {
            consistencyMessage = "Every day is a fresh start. Begin again today! 🌅";
        } else if (percentage >= 20 && percentage <= 39) {
            consistencyMessage = "Small steps add up. Consistency is key! 🔑";
        } else if (percentage >= 40 && percentage <= 59) {
            consistencyMessage = "Steady progress. You're building momentum! 🌱";
        } else if (percentage >= 60 && percentage <= 79) {
            consistencyMessage = "Good progress! Keep the streak alive! 💪";
        } else if (percentage >= 80 && percentage <= 100) {
            consistencyMessage = "Excellent consistency! You're crushing your goals! 🏆";
        }
    }

    user.todaysPercentage = percentage;
    await user.save();

    res.render('habits', {
        consistencyMessage: consistencyMessage,
        percentage: percentage,
        habits: habitsData
    });
};

module.exports.getHome = async (req, res) => {

    try {
        let habits = [];
        const userId = req.user.userId;
        const user = await User.findById(userId);

        for (let i = 0; i < user.habbits.length; i++) {

            const habitId = user.habbits[i];
            let habit = await habitFunctions.findHabitFunction(habitId)

            if (habit) {
                habits.push(habit);
            } else {
                console.log("Habit not found:", habitId);
            }
        }

        // for (let i = 0; i < user.habbits.length; i++) {

        //     const habitId = user.habbits[i];

        //     // checks and marks whether the habit is completed for today or not
        //     let abcd = await habitFunctions.calculateTarget(habitId)
        //     console.log(`${abcd}`)

        // }

        res.render('home', { user, habits });

    } catch (error) {
        console.error('Error fetching user or habits:', error);
    }
}

module.exports.getAddHabit = async (req, res) => {
    const userId = req.user.userId
    const user = await User.findById(userId);
    const habits = user.habbits;
    let habitArray = [];
    for (habit of habits) {
        const foundHabit = await habitFunctions.findHabitFunction(habit);
        const name = foundHabit.habitName;
        habitArray.push(name);
    }

    res.render('addHabit', { habitArray: habitArray });
}



module.exports.getProfile = async (req, res) => {

    const user = await User.findById(req.user.userId);

    if (user.friends.length > 0) {
        console.log("not null");
    } else {
        console.log("null")
    }

    res.render('profile', { user: user });

};


module.exports.sendRequest = async (req, res) => {

    const { friendId } = req.body
    const ourId = req.user.userId

    const friend = await User.findById(friendId);
    friend.friendRequest.push(ourId);
    await friend.save();
}
