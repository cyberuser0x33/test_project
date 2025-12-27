import React, { Component } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import TestQuestion from './components/TestQuestion.jsx'
import StartQuiz from './components/StartQuiz.jsx'
import Result from './components/Result.jsx'
export class App extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isQuizStarted: false,
      showResult: false,
      qestionNumber: 0,
      userAnswers: []
      
    }
    this.startQuiz = this.startQuiz.bind(this)
    this.nextQuestion = this.nextQuestion.bind(this)
    this.previousQuestion = this.previousQuestion.bind(this)
    this.stopQuiz = this.stopQuiz.bind(this)
    this.tryAgain = this.tryAgain.bind(this)
  }
  quiz1 = {
    quizName: "HTML test",
    quizDescription: "Test 8 - 12",
    questions: [
      {
        questionId: 1,
        questionText: "Вкажіть тег заголовку?",
        answers: ["p", "h1", "li"],
        correctAnswer: "h1"
      },
      {
        questionId: 2,
        questionText: "Вкажіть тег параграф?",
        answers: ["img", "h1", "p"],
        correctAnswer: "p"
      },
      {
        questionId: 3,
        questionText: "Вкажіть тег списку?",
        answers: ["img", "span", "li"],
        correctAnswer: "li"
      }
    ],
    time: 300
  }

  nextQuestion() {
    if (this.state.qestionNumber != this.quiz1.questions.length - 1) {
      this.setState({
        qestionNumber: this.state.qestionNumber + 1
      })
    }
  }

  previousQuestion() {
    if (this.state.qestionNumber > 0) {
      this.setState({
        qestionNumber: this.state.qestionNumber - 1
      })
    }
  }

  startQuiz() {
    this.setState({
      isQuizStarted: true
    })
  }

  stopQuiz(answers) {
    this.setState({
      isQuizStarted: false,
      userAnswers: answers,
      showResult: true
    })
  }
  tryAgain(){
    console.log("try again")
    this.setState({
      isQuizStarted: false,
      showResult: false,
      qestionNumber: 0,
      userAnswers: []
    })
  }

  render() {
    return (
      <>
        <Header />
        {this.state.isQuizStarted ? (
          <TestQuestion
            questionId={this.quiz1.questions[this.state.qestionNumber].questionId}
            questionText={this.quiz1.questions[this.state.qestionNumber].questionText}
            answers={this.quiz1.questions[this.state.qestionNumber].answers}
            correctAnswer={this.quiz1.questions[this.state.qestionNumber].correctAnswer}
            count={this.quiz1.questions.length}
            time={this.quiz1.time}
            nextQuestion={this.nextQuestion}
            previousQuestion={this.previousQuestion}
            stopQuiz={this.stopQuiz}
          />

        ): this.state.showResult ?(
          <Result
            name={this.quiz1.quizName}
            result={this.state.userAnswers.length}
            count={this.quiz1.questions.length}
            tryAgain={this.startQuiz}
          />
        ): (
          <StartQuiz
            name={this.quiz1.quizName}
            description={this.quiz1.quizDescription}
            startQuiz={this.startQuiz}
            
          />
        )}
        <Footer />
      </>
    )
  }
}

export default App