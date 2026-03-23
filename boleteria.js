// Configuración de Firebase (¡Reemplaza con tus datos!)
const firebaseConfig = {
    apiKey: "AIzaSyA64VKyKDt9-vYVE93MKhHxRoHpmW0C4UI",
    authDomain: "payments-56ad7.firebaseapp.com",
    projectId: "payments-56ad7",
    storageBucket: "payments-56ad7.firebasestorage.app",
    messagingSenderId: "556465390600",
    appId: "1:556465390600:web:906d63ac93b14df088fdbd",
    measurementId: "G-C5N1VQF2PK"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Datos de las películas
const movies = {
    lilo: { title: "LILO & STITCH: LIVE ACTION", poster: "Images/lilo.jpg", price: 25.00 },
    imposible: { title: "MISIÓN IMPOSIBLE: SENTENCIA FINAL", poster: "Images/imposible.jpg", price: 22.00 },
    destino: { title: "DESTINO FINAL: LAZOS DE SANGRE", poster: "Images/destino.jpg", price: 18.00 },
    karate: { title: "KARATE KID: LEYENDAS", poster: "Images/karate.jpg", price: 20.00 },
    chica: { title: "LA CHICA DE LA AGUJA", poster: "Images/lachica.jpg", price: 16.00 },
    soltera: { title: "SOLTERA, CASADA, VIUDA, DIVORCIADA 2", poster: "Images/soltera.jpg", price: 15.00 },
    vengadores: { title: "THUNDERBOLTS", poster: "Images/vengadores.jpg", price: 23.00 },
    minecraft: { title: "MINECRAFT: LA PELÍCULA", poster: "Images/minecraft.jpg", price: 17.00 },
    jurassic: { title: "JURASSIC WORLD REBIRTH", poster: "Images/jurassic.jpg", price: 21.00 },
    farfan: { title: "LA FOQUITA: EL 10 DE LA CALLE", poster: "Images/farfan.jpg", price: 15.00 }
};

// Elementos del DOM
const movieSelect = document.getElementById('movie');
const summaryPoster = document.getElementById('summary-poster');
const summaryMovie = document.getElementById('summary-movie');
const summaryCinema = document.getElementById('summary-cinema');
const summaryRoom = document.getElementById('summary-room');
const summaryDate = document.getElementById('summary-date');
const summaryTime = document.getElementById('summary-time');
const summarySeats = document.getElementById('summary-seats');
const summaryTickets = document.getElementById('summary-tickets');
const summaryTotal = document.getElementById('summary-total');
const proceedPaymentBtn = document.getElementById('proceed-payment');
const paymentModal = document.getElementById('payment-modal');
const confirmationModal = document.getElementById('confirmation-modal');
const closeModalBtns = document.querySelectorAll('.close-modal, #close-modal-btn, #cancel-payment');
const paymentMethods = document.querySelectorAll('.payment-method');
const paymentForms = {
    visa: document.getElementById('card-form'),
    mastercard: document.getElementById('card-form'),
    yape: document.getElementById('yape-form'),
    plin: document.getElementById('plin-form')
};
const confirmPaymentBtn = document.getElementById('confirm-payment');
const paymentProcessing = document.getElementById('payment-processing');
const paymentSuccess = document.getElementById('payment-success');
const cardNumberInput = document.getElementById('card-number');
const cardExpiryInput = document.getElementById('card-expiry');
const cardCvvInput = document.getElementById('card-cvv');
const yapeAmount = document.getElementById('yape-amount');
const plinAmount = document.getElementById('plin-amount');
const ticketId = document.getElementById('ticket-id');
const ticketMovie = document.getElementById('ticket-movie');
const ticketCinema = document.getElementById('ticket-cinema');
const ticketRoom = document.getElementById('ticket-room');
const ticketDate = document.getElementById('ticket-date');
const ticketTime = document.getElementById('ticket-time');
const ticketSeats = document.getElementById('ticket-seats');
const ticketTickets = document.getElementById('ticket-tickets');
const ticketTotal = document.getElementById('ticket-total');

let selectedPaymentMethod = 'visa';

/* ==================== FUNCIONES DE FECHA ==================== */
function formatDate(date) {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
}

function generateDateOptions() {
    const dateSelect = document.getElementById('date');
    dateSelect.innerHTML = '<option value="">Selecciona una fecha</option>';
    
    const today = new Date();
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        const option = document.createElement('option');
        option.value = date.toISOString().split('T')[0];
        
        if (i === 0) option.textContent = `Hoy, ${date.getDate()} ${months[date.getMonth()]}`;
        else if (i === 1) option.textContent = `Mañana, ${date.getDate()} ${months[date.getMonth()]}`;
        else option.textContent = formatDate(date);
        
        dateSelect.appendChild(option);
    }
    
    dateSelect.value = today.toISOString().split('T')[0];
    updateSummaryDate(today.toISOString().split('T')[0]);
}

function updateSummaryDate(dateString) {
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const date = new Date(dateString + 'T12:00:00');
    summaryDate.textContent = `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/* ==================== FUNCIONES PRINCIPALES ==================== */
async function savePaymentToFirebase() {
    const selectedSeats = Array.from(document.querySelectorAll('.seat.selected:not(.legend)'));
    const selectedMovie = movieSelect.value;
    
    const paymentData = {
        movie: summaryMovie.textContent,
        movieId: selectedMovie,
        cinema: summaryCinema.textContent,
        cinemaId: document.getElementById('cinema').value,
        date: summaryDate.textContent,
        dateValue: document.getElementById('date').value,
        time: summaryTime.textContent,
        seats: summarySeats.textContent,
        seatsIds: selectedSeats.map(s => s.textContent),
        total: summaryTotal.textContent,
        totalValue: parseFloat(summaryTotal.textContent.replace('S/ ', '')),
        paymentMethod: selectedPaymentMethod,
        status: "pending",
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        customerEmail: "correo@usuario.com"
    };

    try {
        const docRef = await db.collection("payments").add(paymentData);
        return {
            id: docRef.id,
            status: "pending"
        };
    } catch (error) {
        console.error("Error al guardar:", error);
        return null;
    }
}

function updateMovieDetails(movie) {
    summaryPoster.src = movie.poster;
    summaryMovie.textContent = movie.title;
}

function updateSelectedSeats() {
    const selectedSeats = Array.from(document.querySelectorAll('.seat.selected:not(.legend)'));
    const seatsText = selectedSeats.length > 0 ? 
        `Fila ${Math.ceil(parseInt(selectedSeats[0].textContent)/8)} - ${selectedSeats.map(s => s.textContent).join(', ')}` : 
        'Ningún asiento seleccionado';
    
    summarySeats.textContent = seatsText;
    
    const selectedMovie = movieSelect.value;
    if (selectedMovie && movies[selectedMovie]) {
        const total = (movies[selectedMovie].price * selectedSeats.length).toFixed(2);
        summaryTickets.textContent = `${selectedSeats.length} x S/ ${movies[selectedMovie].price.toFixed(2)}`;
        summaryTotal.textContent = `S/ ${total}`;
    }
}

// Variable global para almacenar el ID de la transacción
let currentTransactionId = null;

// Modifica la función processPayment para escuchar confirmaciones
async function processPayment() {
    paymentForms[selectedPaymentMethod].classList.add('hidden');
    paymentProcessing.classList.remove('hidden');
    confirmPaymentBtn.disabled = true;
    
    try {
        // Simular procesamiento de pago
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Guardar en Firebase como "pending"
        const paymentResult = await savePaymentToFirebase();
        
        if (!paymentResult) throw new Error("Error al registrar el pago");
        
        currentTransactionId = paymentResult.id;
        
        // Mostrar mensaje de pago registrado
        paymentProcessing.classList.add('hidden');
        
        const waitingMessage = `
            <div class="text-center">
                <i class="fas fa-clock fa-3x mb-3" style="color: #FFD700;"></i>
                <h4>Pago registrado</h4>
                <p class="mb-3">Tu pago está bajo verificación. Recibirás una notificación cuando sea confirmado.</p>
                <p class="small-text">ID de transacción: <strong>${paymentResult.id}</strong></p>
                <button class="btn" id="close-payment-modal">Aceptar</button>
            </div>
        `;
        
        paymentSuccess.innerHTML = waitingMessage;
        paymentSuccess.classList.remove('hidden');
        
        // Escuchar cambios en el estado del pago
        listenForPaymentConfirmation(paymentResult.id);
        
        // Cerrar modal al hacer clic
        document.getElementById('close-payment-modal').addEventListener('click', () => {
            paymentModal.style.display = 'none';
            resetPaymentForms();
        });
        
    } catch (error) {
        console.error("Error:", error);
        alert("Error al procesar el pago");
        resetPaymentForms();
    }
}

// Función para escuchar confirmación del pago
function listenForPaymentConfirmation(paymentId) {
    db.collection("payments").doc(paymentId).onSnapshot((doc) => {
        const paymentData = doc.data();
        if (paymentData.status === "confirmed") {
            // Mostrar modal de pago confirmado
            document.getElementById('confirmed-ticket-id').textContent = `#${paymentId}`;
            document.getElementById('payment-confirmed-modal').style.display = 'flex';
            
            // Configurar botón para ver boletos
            document.getElementById('view-ticket-btn').addEventListener('click', () => {
                document.getElementById('payment-confirmed-modal').style.display = 'none';
                showConfirmationModal(paymentId);
            });
        }
    });
}

function showConfirmationModal(transactionId) {
    ticketId.textContent = transactionId;
    ticketMovie.textContent = summaryMovie.textContent;
    ticketCinema.textContent = summaryCinema.textContent;
    ticketRoom.textContent = summaryRoom.textContent;
    ticketDate.textContent = summaryDate.textContent;
    ticketTime.textContent = summaryTime.textContent;
    ticketSeats.textContent = summarySeats.textContent;
    ticketTickets.textContent = summaryTickets.textContent;
    ticketTotal.textContent = summaryTotal.textContent;
    
    confirmationModal.style.display = 'flex';
}

/* ==================== INICIALIZACIÓN ==================== */
document.addEventListener('DOMContentLoaded', function() {
    setupDefaultValues();
    setupEventListeners();
});

function setupDefaultValues() {
    movieSelect.value = 'farfan';
    updateMovieDetails(movies.farfan);
    document.getElementById('cinema').value = 'cine1';
    summaryCinema.textContent = 'Cineplanet Megaplaza';
    generateDateOptions();
    updateSelectedSeats();
}

function setupEventListeners() {
    movieSelect.addEventListener('change', function() {
        const selectedMovie = this.value;
        if (selectedMovie && movies[selectedMovie]) {
            updateMovieDetails(movies[selectedMovie]);
            updateSelectedSeats();
        }
    });

    document.querySelectorAll('.seat:not(.legend):not(.occupied)').forEach(seat => {
        seat.addEventListener('click', function() {
            this.classList.toggle('selected');
            updateSelectedSeats();
        });
    });

    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.addEventListener('click', function() {
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
            this.classList.add('selected');
            summaryTime.textContent = this.textContent;
        });
    });

    document.getElementById('cinema').addEventListener('change', function() {
        summaryCinema.textContent = this.options[this.selectedIndex].text;
    });

    document.getElementById('date').addEventListener('change', function() {
        updateSummaryDate(this.value);
    });

    proceedPaymentBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (validateSelection()) {
            preparePaymentModal();
            paymentModal.style.display = 'flex';
        }
    });

    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            selectPaymentMethod(this.dataset.method);
        });
    });

    cardNumberInput.addEventListener('input', formatCardNumber);
    cardExpiryInput.addEventListener('input', formatExpiryDate);
    cardCvvInput.addEventListener('input', validateCardForm);

    confirmPaymentBtn.addEventListener('click', processPayment);

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.modal-overlay').forEach(modal => {
                modal.style.display = 'none';
            });
            resetPaymentForms();
        });
    });

    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                resetPaymentForms();
            }
        });
    });
}

/* ==================== FUNCIONES AUXILIARES ==================== */
function validateSelection() {
    if (!movieSelect.value) {
        alert('Por favor selecciona una película');
        return false;
    }
    
    if (document.getElementById('cinema').value === "") {
        alert('Por favor selecciona un cine');
        return false;
    }
    
    if (document.getElementById('date').value === "") {
        alert('Por favor selecciona una fecha');
        return false;
    }
    
    if (document.querySelectorAll('.seat.selected').length === 0) {
        alert('Por favor selecciona al menos un asiento');
        return false;
    }
    
    return true;
}

function preparePaymentModal() {
    yapeAmount.textContent = summaryTotal.textContent;
    plinAmount.textContent = summaryTotal.textContent;
    resetPaymentForms();
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    paymentMethods.forEach(m => m.classList.remove('selected'));
    document.querySelector(`.payment-method[data-method="${method}"]`).classList.add('selected');
    
    Object.values(paymentForms).forEach(form => form.classList.add('hidden'));
    paymentForms[method].classList.remove('hidden');
    
    if (method === 'yape' || method === 'plin') {
        confirmPaymentBtn.disabled = false;
    } else {
        validateCardForm();
    }
}

function formatCardNumber(e) {
    let value = e.target.value.replace(/\s+/g, '');
    if (value.length > 0) value = value.match(/.{1,4}/g).join(' ');
    e.target.value = value;
    validateCardForm();
}

function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D+/g, '');
    if (value.length > 2) value = value.substring(0, 2) + '/' + value.substring(2, 4);
    e.target.value = value;
    validateCardForm();
}

function validateCardForm() {
    const cardNumberValid = cardNumberInput.value.replace(/\s+/g, '').length === 16;
    const expiryValid = cardExpiryInput.value.length === 5;
    const cvvValid = cardCvvInput.value.length === 3;
    confirmPaymentBtn.disabled = !(cardNumberValid && expiryValid && cvvValid);
}

function resetPaymentForms() {
    cardNumberInput.value = '';
    cardExpiryInput.value = '';
    cardCvvInput.value = '';
    
    paymentMethods.forEach(m => m.classList.remove('selected'));
    document.querySelector('.payment-method[data-method="visa"]').classList.add('selected');
    selectedPaymentMethod = 'visa';
    
    Object.values(paymentForms).forEach(form => form.classList.add('hidden'));
    paymentForms.visa.classList.remove('hidden');
    paymentProcessing.classList.add('hidden');
    paymentSuccess.classList.add('hidden');
    confirmPaymentBtn.disabled = true;
}

