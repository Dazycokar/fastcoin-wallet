import "./Tokenomics.css";

function Tokenomics(){
    return(
        <div className="token">
            <div className="token-con">
                <h2>Tokenomics of Cheetcoin (CTC)</h2>
                <ul>
                    <li><strong>Total Supply:</strong> 1,000,000,000 CTC</li>
                    <li><strong>Initial Distribution:</strong>
                        <ul>
                            <li>40% Public Sale</li>
                            <li>20% Team & Advisors (locked for 1 year)</li>
                            <li>15% Marketing & Partnerships</li>
                            <li>15% Ecosystem Development</li>
                            <li>10% Reserve Fund</li>
                        </ul>
                    </li>
                    <li><strong>Transaction Fees:</strong> 0.5% per transaction, redistributed to holders and liquidity pool.</li>
                    <li><strong>Burn Mechanism:</strong> Quarterly burns based on transaction volume to reduce supply and increase scarcity.</li>
                </ul>
            </div>
        </div>
    )
};

export default Tokenomics;