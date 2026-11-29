
pipeline {

    agent any

    environment {
        PATH = "/usr/local/bin:/opt/homebrew/bin:${env.PATH}"
        DEPLOY_DIR = "/Users/lamontae/deploy/cicd-self-learning"
    }

    stages {

        stage('TEST') {
            steps {
                sh 'node --version'
                sh 'npm test'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Starting Local Deployment...'

                sh '''
                    mkdir -p "$DEPLOY_DIR"

                    rsync -av --delete \
                        --exclude='.git' \
                        --exclude='node_modules' \
                        ./ "$DEPLOY_DIR/"
                '''

                echo 'Local Deployment Completed!'
            }
        }
    }
}
