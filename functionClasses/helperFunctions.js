class helperFunctions {

    // returns today's date
    getToday = async () => {

        let today = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(new Date());

        // today = "2026-11-10"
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
}

module.exports = helperFunctions;