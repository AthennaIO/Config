/**
 * @athenna/config
 *
 * (c) João Lenon <lenonSec7@gmail.com>
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

import { Config } from '#src'

export default {
  helmet: Config.is('app.environment', 'production'),
  vite: {
    dev: Config.isNot('app.environment', ['production', 'development'])
  }
}
