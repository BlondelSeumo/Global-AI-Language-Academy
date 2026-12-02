import React from 'react';import {createRoot} from 'react-dom/client';import Accounts from './Accounts';import './styles.css';
class RecoveryBoundary extends React.Component<React.PropsWithChildren, {failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(error:Error){console.error('Application rendering failed',error)}
 render(){return this.state.failed?<div className="account-shell"><div className="panel account-card"><h1>Application could not render</h1><p>Reload the page. If the issue persists, check the browser console and API health. No progress is reset by this action.</p><button onClick={()=>location.reload()}>Reload application</button></div></div>:this.props.children}
}
createRoot(document.getElementById('root')!).render(<RecoveryBoundary><Accounts/></RecoveryBoundary>);
