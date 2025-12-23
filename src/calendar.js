import calendar from '@lemonadejs/calendarjs';
import timeline from '@lemonadejs/timeline';
import schedule from '@lemonadejs/schedule';
import event from '@lemonadejs/schedule/dist/event';
import utils from '@jsuites/utils';

import './calendar.css';
import '@lemonadejs/calendarjs/dist/style.css';
import '@lemonadejs/timeline/dist/style.css';
import '@lemonadejs/schedule/dist/style.css';

let about = function () {
    return {
        name: 'CalendarJS CE',
        version: '1.0.1',
        url: 'https://calendarjs.com/',
    };
};

const setDictionary = function(d) {
    if (! document.dictionary) {
        document.dictionary = {}
    }
    // Replace the key into the dictionary and append the new ones
    let k = Object.keys(d);
    for (let i = 0; i < k.length; i++) {
        document.dictionary[k[i]] = d[k[i]];
    }
}

let calendarjs = {
    Calendar: calendar,
    Timeline: timeline,
    Schedule: schedule,
    Event: event,
    Helpers: utils.Helpers,
    setDictionary: setDictionary,
    about: about,
}

export default calendarjs;