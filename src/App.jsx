import { useState } from 'react'
import './App.css'

function App() {
  const [bill, setBill] = useState('')
  const [tip, setTip] = useState(15)
  const [people, setPeople] = useState(1)

  const billAmount = parseFloat(bill) || 0
  const tipAmount = (billAmount * tip) / 100
  const totalAmount = billAmount + tipAmount
  const tipPerPerson = people > 0 ? tipAmount / people : 0
  const totalPerPerson = people > 0 ? totalAmount / people : 0

  return (
    <main className="main-wrapper">
      <header className="header">
        <h1>Calculadora de <br /><span>Gorjeta</span></h1>
        <p className="description">
          Divida a conta e calcule a gorjeta de forma simples e rápida entre seus amigos.
        </p>
      </header>
      
      <div className="container">
        <section className="calculator-card">
          <div className="input-group">
            <div className="label-row">
              <label htmlFor="bill">Valor da Conta</label>
              <span className="unit">R$</span>
            </div>
            <div className="input-wrapper">
              <span className="icon">💰</span>
              <input 
                id="bill"
                type="number" 
                value={bill} 
                onChange={(e) => setBill(e.target.value)} 
                placeholder="0.00"
                min="0"
              />
            </div>
          </div>

          <div className="input-group">
            <div className="label-row">
              <label htmlFor="tip">Porcentagem ({tip}%)</label>
            </div>
            <div className="range-wrapper">
              <input 
                id="tip"
                type="range" 
                min="0" 
                max="100" 
                value={tip} 
                onChange={(e) => setTip(parseInt(e.target.value))} 
              />
              <div className="tip-presets">
                {[5, 10, 15, 25, 50].map(val => (
                  <button 
                    key={val} 
                    className={`preset-btn ${tip === val ? 'active' : ''}`}
                    onClick={() => setTip(val)}
                  >
                    {val}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="input-group">
            <div className="label-row">
              <label htmlFor="people">Número de Pessoas</label>
              {people <= 0 && <span className="error-msg">Não pode ser zero</span>}
            </div>
            <div className="input-wrapper">
              <span className="icon">👥</span>
              <input 
                id="people"
                type="number" 
                className={people <= 0 ? 'input-error' : ''}
                value={people} 
                onChange={(e) => setPeople(parseInt(e.target.value) || 0)} 
                min="0"
              />
            </div>
          </div>
        </section>

        <section className="results-card">
          <div className="results-group">
            <div className="result-item">
              <div>
                <p className="result-title">Gorjeta</p>
                <p className="result-subtitle">/ pessoa</p>
              </div>
              <p className="result-value">R$ {tipPerPerson.toFixed(2)}</p>
            </div>
            
            <div className="result-item">
              <div>
                <p className="result-title">Total</p>
                <p className="result-subtitle">/ pessoa</p>
              </div>
              <p className="result-value">R$ {totalPerPerson.toFixed(2)}</p>
            </div>
          </div>

          <div className="results-footer">
            <div className="footer-item">
              <span>Gorjeta Bruta:</span>
              <strong>R$ {tipAmount.toFixed(2)}</strong>
            </div>
            <div className="footer-item">
              <span>Total da Conta:</span>
              <strong>R$ {totalAmount.toFixed(2)}</strong>
            </div>
            
            <button 
              className="reset-btn"
              disabled={!bill && tip === 15 && people === 1}
              onClick={() => {
                setBill('')
                setTip(15)
                setPeople(1)
              }}
            >
              LIMPAR TUDO
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
