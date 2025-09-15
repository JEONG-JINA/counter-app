export default function Viewer({count}) {
	return (
		<>
			<section className="viewer">
				<dl>
					<td>현재 카운트 :</td>
					<dd>{count}</dd>
				</dl>
			</section>
		</>
	)
}