// Adapted from Move Window to Center,
// Copyright (C) 2018 Konstantinos Smanis <konstantinos.smanis@gmail.com>
//
// Port to KWin 6 adapted from that of Ultrawide Windows by Luca Moschella and
// Vangelis Tasoulas.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 2 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

registerShortcut("ResizeOneThirdNew", "Resize to 1/3 of screen width (v2)", "Meta+Shift+Z", function () {
    var client = workspace.activeWindow;
    if (client.resizeable) {
        var geom = client.frameGeometry;
        var maxArea = workspace.clientArea(KWin.MaximizeArea, client);
        client.frameGeometry = {
            x: geom.x,
            y: geom.y,
            width: maxArea.width / 3,
            height: geom.height
        };
    }
});
