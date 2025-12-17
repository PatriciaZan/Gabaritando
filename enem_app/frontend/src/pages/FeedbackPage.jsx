import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "../styles/pages/feedbackPage.sass";
import StatCard from "../components/StatCard.jsx";
import { FaChartLine, FaClock, FaTrophy, FaList, FaCheck, FaTimes } from "react-icons/fa";
import { FaCircleQuestion } from "react-icons/fa6";

export default function FeedbackPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { id: areaId } = useParams();

    // Estado para controlar a visualização do modal de gabarito
    const [showReview, setShowReview] = useState(false);

    const {
        levelId,
        correct = 0,
        totalQuestions = 5,
        xpEarned = 0,
        levelCompleted = false,
        totalTime = 0,
        perQuestion = []
    } = location.state || {};

    const percent = totalQuestions ? Math.floor((correct / totalQuestions) * 100) : 0;
    const answerTimeAverage = totalQuestions ? totalTime / totalQuestions : 0;

    function formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`;
    }

    function handleBack() {
        navigate(`/skillPage/${areaId}`);
    }

    function handleTryAgain() {
        navigate(`/skillPage/${areaId}/answer/${levelId}`);
    }

    const renderReviewModal = () => (
        <div className="review-overlay">
            <div className="review-content">
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <h3>Gabarito da Sessão</h3>
                    <button className="close-x-btn" onClick={() => setShowReview(false)}><FaTimes/></button>
                </div>

                <div className="review-list">
                    {perQuestion.map((q, index) => (
                        // Usa q.correct para definir a cor da borda (Verde/Vermelho) da questão
                        <div
                            key={q.questionId || index}
                            className={`review-item ${q.correct ? 'correct' : 'wrong'}`}
                        >
                            {/* CABEÇALHO DA QUESTÃO */}
                            <div className="review-header">
                                <span className="question-number">Questão {index + 1}</span>
                                <div className="item-status">
                                    {q.correct ? (
                                        <span className="status-tag correct">
                                            <FaCheck /> Acertou (+{q.xpEarned} XP)
                                        </span>
                                    ) : (
                                        <span className="status-tag wrong">
                                            <FaTimes /> Errou
                                        </span>
                                    )}
                                </div>
                            </div>

                            <p className="review-question-text">
                                {q.questionText || "Enunciado não disponível."}
                            </p>

                            {q.alternatives && q.alternatives.length > 0 && (
                                <div className="review-alternatives">
                                    {q.alternatives.map((alt, i) => (
                                        <div
                                            key={alt.alternativeId || i}
                                            // Se alt.isCorrect for true, destaca em verde (Gabarito)
                                            className={`review-alt-row ${alt.isCorrect ? 'alt-correct' : ''}`}
                                        >
                                            <div className="alt-icon">
                                                {alt.isCorrect ? (
                                                    <FaCheck color="green" title="Alternativa Correta" />
                                                ) : (
                                                    <div className="dot" />
                                                )}
                                            </div>
                                            <span className="alt-text">{alt.text}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <button className="positive-screen-btn review-close-btn" onClick={() => setShowReview(false)}>
                    Fechar Gabarito
                </button>
            </div>
        </div>
    );

    return (
        <>
            {showReview && renderReviewModal()}

            {levelCompleted ? (
                <div className="positive-feedback-screen">
                    <img
                        id="positive-image"
                        src="/Questions/well-done-image.svg"
                        alt="Imagem feedback positivo"
                    />
                    <h3 className="feedback-title">Mandou bem!</h3>
                    <p className="feedback-text">Você está dominando esse assunto e já pode avançar para o próximo nível.</p>

                    <div className="results-container">
                        <StatCard
                            icon={<FaClock size={20} />}
                            value={formatTime(totalTime)}
                            label="Tempo da sessão"
                            className="results-icon"
                        />
                        <StatCard
                            icon={<FaChartLine size={20} />}
                            value={percent + "%"}
                            label="Acertos"
                            className="results-icon"
                        />
                        <StatCard
                            icon={<FaTrophy size={20} />}
                            value={xpEarned}
                            label="XPs recebidos"
                            className="results-icon"
                        />
                        <StatCard
                            icon={<FaCircleQuestion size={20} />}
                            value={formatTime(answerTimeAverage)}
                            label="Tempo por questão"
                            className="results-icon"
                        />
                    </div>

                    <div className="buttons-container" style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button className="positive-screen-btn" onClick={() => setShowReview(true)} style={{backgroundColor: 'var(--accent-secondary)'}}>
                            <FaList style={{marginRight:'5px'}}/> Revisar
                        </button>
                        <button className="positive-screen-btn" id="btn" onClick={handleBack}>Sair</button>
                    </div>
                </div>
            ) : (
                <div className="negative-feedback-screen">
                    <img
                        id="negative-image"
                        src="/Questions/try-again-image.svg"
                        alt="Imagem feedback negativo"
                    />
                    <h3 className="feedback-title">Poxa, não foi dessa vez...</h3>
                    <p className="feedback-text">Continue se esforçando para avançar para o próximo nível.</p>

                    <div className="results-container">
                        <StatCard
                            icon={<FaClock size={20} />}
                            value={formatTime(totalTime)}
                            label="Tempo da sessão"
                            className="results-icon"
                        />
                        <StatCard
                            icon={<FaChartLine size={20} />}
                            value={percent + "%"}
                            label="Acertos"
                            className="results-icon"
                        />
                        <StatCard
                            icon={<FaTrophy size={20} />}
                            value={xpEarned}
                            label="XPs recebidos"
                            className="results-icon"
                        />
                        <StatCard
                            icon={<FaCircleQuestion size={20} />}
                            value={formatTime(answerTimeAverage)}
                            label="Tempo por questão"
                            className="results-icon"
                        />
                    </div>
                    <div className="buttons-container">
                        <button
                            className="negative-screen-btn"
                            onClick={() => setShowReview(true)}
                            style={{backgroundColor: '#6c757d', borderColor: '#6c757d'}}
                        >
                            <FaList style={{marginRight:'5px'}}/> Gabarito
                        </button>
                        <button className="negative-screen-btn" onClick={handleTryAgain}>Tentar novamente</button>
                        <button className="negative-screen-btn" onClick={handleBack}>Sair</button>
                    </div>
                </div>
            )}
        </>
    );
}