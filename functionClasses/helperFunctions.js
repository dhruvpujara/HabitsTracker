class helperFunctions {

    // returns today's date
    getToday = async () => {

        let today = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(new Date());

        // change only for the testing purpose
        // today = "2026-12-15"
        return today;

    }


    getLastMonday = async () => {

        /**
       * Returns the most recent Monday as a "YYYY-MM-DD" string.
       * If today is Monday, returns today's date.
       */

        const today = await this.getToday()

        const d = new Date(today);
        d.setHours(0, 0, 0, 0);           // normalize to local midnight

        const day = d.getDay();           // 0 = Sun, 1 = Mon, ..., 6 = Sat
        const diff = (day + 6) % 7;       // days since last Monday
        d.setDate(d.getDate() - diff);

        // Format as YYYY-MM-DD using LOCAL date parts (not toISOString!)
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
    }

    getLastSunday = async () => {

        /**
         * Returns the last day of the current week (Sunday)
         * as a "YYYY-MM-DD" string.
         * Week is assumed to start on Monday.
         */

        const monday = await this.getLastMonday();      // "YYYY-MM-DD"
        const d = new Date(monday + "T00:00:00");       // parse as LOCAL, not UTC
        d.setDate(d.getDate() + 6);                     // Monday + 6 = Sunday

        // Format as YYYY-MM-DD using LOCAL date parts
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");

        return `${yyyy}-${mm}-${dd}`;
    }

    getFirstDateOfMonth = async () => {

        /**
         * Returns the first date of the current month
         * as a "YYYY-MM-DD" string.
         */

        const today = await this.getToday();
        const d = new Date(today);

        d.setDate(1);

        // Format as YYYY-MM-DD using LOCAL date parts
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");

        return `${yyyy}-${mm}-${dd}`;
    }

    getLastDayOfMonth = async () => {

        /**
         * Returns the last calendar day of the current month
         * as a "YYYY-MM-DD" string.
         */

        const today = await this.getToday();
        const d = new Date(today);

        // Day 0 of next month = last day of current month
        d.setMonth(d.getMonth() + 1, 0);

        // Format as YYYY-MM-DD using LOCAL date parts
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");

        return `${yyyy}-${mm}-${dd}`;
    }
}

module.exports = helperFunctions;