
function Modal({ mensaje, onClose }) {
    return (
      <div style={{
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        zIndex: 1000
      }}>
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '10px',
          textAlign: 'center',
          maxWidth: '400px'
        }}>
          <h3>{mensaje}</h3>
          <button onClick={onClose} style={{ marginTop: '1rem' }}>Cerrar</button>
        </div>
      </div>
    )
  }
  
  export default Modal
  