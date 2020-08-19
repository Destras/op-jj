const config = {
    env: 'development'
}
const URL = config.env === 'development' ? 'http://localhost:5000' : ''

export { URL }

export default config