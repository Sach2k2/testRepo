pipeline {
    agent any

    tools {
        nodejs 'NodeJS-24'
    }

    triggers {
    
        // githubPush()
        pollSCM('* * * * *')
    }

    parameters {
        choice(
            name: 'TEST_ENV',
            choices: ['dev', 'qa', 'uat'],
            description: 'Select execution environment'
        )
        choice(
            name: 'TEST_TAG',
            choices: ['all', '@fast', '@report', '@slow', '@vrt'],
            description: 'Select Playwright test tag'
        )
    }

    environment {
        CI = 'true'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 60, unit: 'MINUTES')
    }

    stages {
        stage('Environment Check') {
            steps {
                sh '''
                    echo "================================"
                    echo "Environment : $TEST_ENV"
                    echo "Test Tag    : $TEST_TAG"
                    echo "================================"

                    node --version
                    npm --version

                    test -f "package.json"
                    test -f "package-lock.json"
                    test -f "playwright.config.ts"
                    

                    echo "Environment validation successful."
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('Prepare Test Execution') {
            steps {
                sh '''
                    rm -rf playwright-report allure-results test-results
                    echo "Previous test results cleaned."
                '''
            }
        }

        // stage('Execute Playwright Tests') {
        //     steps {
        //         sh '''
        //             echo "================================"
        //             echo "Starting Playwright Execution"
        //             echo "Environment : $TEST_ENV"
        //             echo "Test Tag    : $TEST_TAG"
        //             echo "================================"

        //             export ENV="$TEST_ENV"

        //             if [ "$TEST_TAG" = "all" ]; then
        //                 npx playwright test
        //             else
        //                 npx playwright test --grep "$TEST_TAG"
        //             fi
        //         '''
        //     }
        // }
        stage('Execute Playwright Tests') {
            steps {
                // Injects the matching Secret File as .env.<TEST_ENV> and deletes it after the block
                withCredentials([file(credentialsId: "env-${params.TEST_ENV}", variable: 'ENV_FILE')]) {
                    sh '''
                        cp "$ENV_FILE" ".env.$TEST_ENV"
                        export ENV="$TEST_ENV"

                        if [ "$TEST_TAG" = "all" ]; then
                            npx playwright test
                        else
                            npx playwright test --grep "$TEST_TAG"
                        fi
                    '''
                }
            }
    }

    post {
        always {
            script {
                if (fileExists('allure-results')) {
                    sh 'npx allure generate allure-results --clean -o allure-report'
                }

                if (fileExists('playwright-report/index.html')) {
                    publishHTML(target: [
                        allowMissing: true,
                        alwaysLinkToLastBuild: true,
                        keepAll: true,
                        reportDir: 'playwright-report',
                        reportFiles: 'index.html',
                        reportName: 'Playwright HTML Report'
                    ])
                }

                if (fileExists('allure-report/index.html')) {
                    publishHTML(target: [
                        allowMissing: true,
                        alwaysLinkToLastBuild: true,
                        keepAll: true,
                        reportDir: 'allure-report',
                        reportFiles: 'index.html',
                        reportName: 'Allure Report'
                    ])
                }

                def attachments = []
                if (fileExists('playwright-report/index.html')) {
                    sh 'zip -qr playwright-report.zip playwright-report'
                    attachments.add('playwright-report.zip')
                }
                if (fileExists('allure-report/index.html')) {
                    sh 'zip -qr allure-report.zip allure-report'
                    attachments.add('allure-report.zip')
                }

                archiveArtifacts(
                    artifacts: 'playwright-report/**, allure-report/**, *.zip',
                    allowEmptyArchive: true
                )

                def emailBody = """
                    <html>
                    <body>
                        <h2>Playwright Automation Execution Report</h2>
                        <p><b>Build Status:</b> ${currentBuild.currentResult}</p>
                        <p><b>Build Number:</b> ${env.BUILD_NUMBER}</p>
                        <p><b>Environment:</b> ${params.TEST_ENV}</p>
                        <p><b>Test Tag:</b> ${params.TEST_TAG}</p>
                        <hr/>
                        <p><b>Playwright HTML Report:</b> <a href="${env.BUILD_URL}Playwright_20HTML_20Report/">View Report</a></p>
                        <p><b>Allure Report:</b> <a href="${env.BUILD_URL}Allure_20Report/">View Report</a></p>
                        <p>Reports are attached to this email when available.</p>
                        <p><a href="${env.BUILD_URL}">Open Jenkins Build</a></p>
                    </body>
                    </html>
                """

                emailext(
                    subject: "${currentBuild.currentResult}: Playwright Automation - Build #${env.BUILD_NUMBER}",
                    body: emailBody,
                    mimeType: 'text/html',
                    to: 'sach2k2@gmail.com',
                    attachmentsPattern: attachments.join(',')
                )
            }
        }
    }
}
