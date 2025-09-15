export default function Controller({handleCount}) {
	return (
		<>
			<section className="controller">
				<ul>
					<li>
						<button type="button" onClick={() => {handleCount(-1)}}>-1</button>
					</li>
					<li>
						<button type="button" onClick={() => {handleCount(-10)}}>-10</button>
					</li>
					<li>
						<button type="button" onClick={() => {handleCount(-100)}}>-100</button>
					</li>
					<li>
						<button type="button" onClick={() => {handleCount(+100)}}>+100</button>
					</li>
					<li>
						<button type="button" onClick={() => {handleCount(+10)}}>+10</button>
					</li>
					<li>
						<button type="button" onClick={() => {handleCount(+1)}}>+1</button>
					</li>
				</ul>
			</section>
		</>
	)
}