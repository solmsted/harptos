import _calculateMoonPhases from '../lib/calculate-moon-phases.js';
import _chai from 'isotropic-dev-dependencies/lib/chai.js';
import _test from 'node:test';

_test.describe('calculate-moon-phases', () => {
    _test.it('should calculate moon phases', () => {
        _chai.expect(_calculateMoonPhases({
            synodicPeriod: 8
        })).to.deep.equal([{
            icon: '🌕',
            name: 'Full Moon',
            value: 1
        }, {
            icon: '🌖',
            name: 'Waning Gibbous',
            value: -.75
        }, {
            icon: '🌗',
            name: 'Last Quarter',
            value: -.5
        }, {
            icon: '🌘',
            name: 'Waning Crescent',
            value: -0.25
        }, {
            icon: '🌑',
            name: 'New Moon',
            value: 0
        }, {
            icon: '🌒',
            name: 'Waxing Crescent',
            value: 0.25
        }, {
            icon: '🌓',
            name: 'First Quarter',
            value: 0.5
        }, {
            icon: '🌔',
            name: 'Waxing Gibbous',
            value: 0.75
        }]);
    });
});
