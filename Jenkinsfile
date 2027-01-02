
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Downloading code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies'
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                echo 'Checking application syntax'
                sh 'node --check app.js'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying Node.js application'

                sh '''
                    npm install --no-save pm2

                    if ./node_modules/.bin/pm2 describe node-app >/dev/null 2>&1
                    then
                        ./node_modules/.bin/pm2 restart node-app --update-env
                    else
                        ./node_modules/.bin/pm2 start app.js --name node-app
                    fi
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment successful!'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}
