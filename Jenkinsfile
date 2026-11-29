pipeline {

	agent any

	environment {
		PATH="/usr/local/bin:$({env.PATH})"
	}
	
	stages {
		stage('TEST') {
			steps {
			  sh 'node --version'
			  sh 'npm test'
			}
		}
	stage('Build'){
		steps{
		  sh 'npm run build'
		}
}
}
}	
