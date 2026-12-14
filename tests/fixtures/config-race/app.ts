/**
 * @athenna/config
 *
 * (c) João Lenon <lenonSec7@gmail.com>
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

/**
 * Simulates a configuration file that takes longer to
 * be imported than the files that read from it.
 */
await new Promise(resolve => setTimeout(resolve, 50))

export default {
  name: 'Athenna',
  environment: 'production'
}
